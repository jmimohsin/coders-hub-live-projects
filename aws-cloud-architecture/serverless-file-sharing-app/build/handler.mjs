// The interactive runner constructs mock authorizer claims. No cloud calls.
export function handler(vault, event) {
  const reader = event.requestContext?.authorizer?.jwt?.claims?.sub;
  if (!reader) return { statusCode: 403 };
  try {
    const bytes = vault.redeem(reader, event.pathParameters.id);
    return { statusCode: 200, isBase64Encoded: true, body: bytes.toString("base64") };
  } catch {
    return { statusCode: 403 };
  }
}
