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

  if (tool === "ChatGPT" && plan === "Team" && teamSize < 3) {
    return {
      recommendation: "Switch to Plus",
      savings: 5,
      reason: "Small teams usually don't need Team plan."
    };
  }

  return {
    recommendation: "Current setup is good",
    savings: 0,
    reason: "No optimization found."
  };
}