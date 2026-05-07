type AuditResult = {
  recommendation: string;
  savings: number;
  reason: string;
};

export function auditEngine(
  tool: string,
  plan: string,
  teamSize: number
): AuditResult {

  // ChatGPT
  if (
    tool.toLowerCase() === "chatgpt" &&
    plan.toLowerCase() === "team" &&
    teamSize < 3
  ) {
    return {
      recommendation: "Switch to Plus",
      savings: 5,
      reason: "Small teams usually don't need Team plan."
    };
  }

  // Cursor
  if (
    tool.toLowerCase() === "cursor" &&
    plan.toLowerCase() === "business" &&
    teamSize < 5
  ) {
    return {
      recommendation: "Switch to Cursor Pro",
      savings: 20,
      reason: "Cursor Business is expensive for small teams."
    };
  }

  // Claude
  if (
    tool.toLowerCase() === "claude" &&
    plan.toLowerCase() === "team" &&
    teamSize < 4
  ) {
    return {
      recommendation: "Use Claude Pro",
      savings: 10,
      reason: "Team plan may not be needed yet."
    };
  }

  return {
    recommendation: "Current setup is good",
    savings: 0,
    reason: "No optimization found."
  };
}