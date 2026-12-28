from pathlib import Path
from tempfile import TemporaryDirectory
from uuid import uuid4
import re
from io import BytesIO

def receive(stream, name, private_dir, limit=4096):
    if not re.fullmatch(r"[a-zA-Z0-9_-]+\.txt", name):
        raise ValueError("Unsupported filename")
    data = stream.read(limit+1)
    if len(data)>limit or b"\x00" in data:
        raise ValueError("Invalid text")
    data.decode("utf-8")
    target = Path(private_dir) / uuid4().hex
    with target.open("xb") as output:
        output.write(data)
    return target

if __name__=="__main__":
    with TemporaryDirectory() as folder:
        saved = receive(BytesIO(b"Hello"), "note.txt", folder)
        assert saved.read_text()=="Hello"
        try:
            receive(BytesIO(b"\x00"), "note.txt", folder)
        except ValueError:
            print("Quarantine checks passed")
        else:
            raise AssertionError("Expected rejection")
