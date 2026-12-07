export function buildHealthPayload(uptimeSeconds: number) {
  return {
    status: "ok",
    uptimeSeconds: Math.max(0, Math.floor(uptimeSeconds))
  };
}
