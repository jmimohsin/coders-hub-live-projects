"""Run without flags for a deterministic offline demo. --live enables real delivery."""
import argparse
import json
import os
import time
from http.client import HTTPException, HTTPSConnection
from pathlib import Path
from urllib.parse import urlsplit


def alert(previous, current):
    if current == previous:
        return None
    if current == "down":
        return "Outage detected"
    if previous == "down":
        return "Service recovered"
    return None


def probe(target):
    connection = HTTPSConnection(target.hostname, target.port, timeout=8)
    try:
        connection.request("GET", target.path or "/", headers={"User-Agent": "CourseMonitor/1"})
        status = connection.getresponse().status
        return "up" if 200 <= status < 300 else "down"
    except (OSError, HTTPException):
        return "down"
    finally:
        connection.close()


def post_message(token, chat, message):
    connection = HTTPSConnection("api.telegram.org", timeout=10)
    try:
        body = json.dumps({"chat_id": chat, "text": message})
        connection.request("POST", f"/bot{token}/sendMessage", body,
                           {"Content-Type": "application/json"})
        response = connection.getresponse()
        try:
            payload = json.loads(response.read())
        except ValueError:
            payload = {}
        return response.status, payload if isinstance(payload, dict) else {}
    finally:
        connection.close()


def deliver(send, sleep=time.sleep):
    for attempt in range(3):
        status, result = send()
        if not isinstance(result, dict):
            return False
        if status == 200 and result.get("ok") is True:
            return True
        if status != 429:
            return False
        # Respect the server even when the retry budget has run out.
        params = result.get("parameters")
        wait = params.get("retry_after") if isinstance(params, dict) else None
        if type(wait) is not int or wait < 0:
            wait = 30
        # Never retry earlier than a long server-requested pause.
        if wait > 300:
            return False
        sleep(max(1, wait))
    return False


def load_status(state, url):
    saved = json.loads(state.read_text()) if state.exists() else {}
    if not isinstance(saved, dict) or saved.get("url") != url:
        return None
    status = saved.get("status")
    return status if status in ("up", "down") else None


def live():
    token, chat, url = (os.getenv(k) for k in ("BOT_TOKEN", "CHAT_ID", "MONITOR_URL"))
    if not all((token, chat, url)):
        raise SystemExit("Set BOT_TOKEN, CHAT_ID and MONITOR_URL in your environment.")
    target = urlsplit(url)
    if (target.scheme != "https" or not target.hostname or target.username is not None
            or target.query or target.fragment):
        raise SystemExit("Use an HTTPS health URL without credentials, query or fragment to avoid storing URL tokens.")
    state = Path(__file__).resolve().with_name("monitor-state.json")
    previous = load_status(state, url)
    while True:
        current = probe(target)
        message = alert(previous, current)
        if message and not deliver(lambda: post_message(token, chat, message)):
            raise SystemExit("Delivery failed. Check the bot settings before restarting.")
        if current != previous:
            temp = state.with_suffix(".tmp")
            temp.write_text(json.dumps({"url": url, "status": current}))
            temp.replace(state)
        previous = current
        print(current, message or "No alert", flush=True)
        time.sleep(60)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true")
    if parser.parse_args().live:
        try:
            live()
        except (OSError, HTTPException, ValueError):
            raise SystemExit("Check your connection, local state and configuration.") from None
    else:
        previous = None
        for current in ("up", "down", "down", "up"):
            print(current, alert(previous, current) or "No alert")
            previous = current
