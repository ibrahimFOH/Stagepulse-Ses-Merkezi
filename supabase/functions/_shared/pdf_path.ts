const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const PDF_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,250}\.pdf$/i;
export function validatePdfPath(userId: string, rawPath: string, fileName: string): boolean {
  if (!UUID.test(userId) || !rawPath || !fileName || rawPath.includes("..") || rawPath.includes("\\"))
    return false;
  const parts = rawPath.split("/");
  return parts.length === 2
    && parts[0] === userId
    && UUID.test(parts[0])
    && PDF_NAME.test(parts[1])
    && parts[1] === fileName
    && !parts[1].startsWith(".");
}
