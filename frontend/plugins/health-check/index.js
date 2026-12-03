// Health check plugin hook
export function checkFrontendHealth() {
  return { status: "ok", timestamp: new Date().toISOString() };
}

