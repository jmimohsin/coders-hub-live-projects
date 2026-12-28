from io import BytesIO
from urllib.parse import unquote_plus
import warnings
from PIL import Image

def thumbnail(data):
    with warnings.catch_warnings():
        warnings.simplefilter("error", Image.DecompressionBombWarning)
        with Image.open(BytesIO(data), formats=["PNG"]) as image:
            if image.width * image.height > 8000000:
                raise ValueError("Image too large")
            image.thumbnail((320,320))
            target = BytesIO()
            image.save(target, format="PNG")
            return target.getvalue()

def handler(event, context):
    import boto3
    storage = boto3.client("s3")
    for record in event["Records"]:
        item = record["s3"]
        key = unquote_plus(item["object"]["key"])
        if not key.startswith("incoming/") or not key.endswith(".png"):
            continue
        bucket = item["bucket"]["name"]
        body = storage.get_object(Bucket=bucket, Key=key)["Body"]
        try:
            data = body.read(5000001)
        finally:
            body.close()
        if len(data) > 5000000:
            raise ValueError("File too large")
        storage.put_object(Bucket=bucket, Key="thumb/"+key[9:],
                           Body=thumbnail(data), ContentType="image/png")
