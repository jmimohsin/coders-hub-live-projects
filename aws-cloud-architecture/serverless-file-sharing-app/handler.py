import os
import time

def handler(event, context):
    import boto3
    reader = event["requestContext"]["authorizer"]["jwt"]["claims"]["sub"]
    table = boto3.resource("dynamodb").Table(os.environ["GRANT_TABLE"])
    grant = table.get_item(Key={"id": event["pathParameters"]["id"]},
                           ConsistentRead=True).get("Item")
    denied = {"statusCode": 403, "body": "Unavailable"}
    if not grant or reader != grant["reader"] or not grant["key"].startswith("private/"):
        return denied
    ttl = min(300, int(grant["expires"]) - int(time.time()))
    if ttl <= 0:
        return denied
    url = boto3.client("s3").generate_presigned_url(
        "get_object", Params={"Bucket": os.environ["BUCKET"], "Key": grant["key"]},
        ExpiresIn=ttl)
    return {"statusCode": 200, "headers": {"Cache-Control":"no-store"}, "body":url}
