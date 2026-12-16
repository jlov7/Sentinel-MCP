export function reportTail(output) {
  return (output || "").split("\n").slice(-12).join("\n").replaceAll(process.cwd(), ".");
}
