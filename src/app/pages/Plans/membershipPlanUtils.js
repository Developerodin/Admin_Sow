/** Same rule as backend getActiveYearlyPlan: latest active yearly plan. */
export function pickAppMembershipPlan(plans) {
  if (!Array.isArray(plans)) return null;
  const yearly = plans.filter(
    (p) =>
      p.active !== false &&
      (p.billingPeriod === "yearly" || p.priceType === "yearly")
  );
  yearly.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  return yearly[0] || null;
}

export function parseFeatureLines(features) {
  const raw = (features && String(features).trim()) || "";
  const lines = raw
    .split(/[,\n•]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return lines.length ? lines : [];
}

export function formatRupeeFromPlan(plan) {
  const paise =
    plan?.amountInPaise != null
      ? Number(plan.amountInPaise)
      : Math.round(Number(plan?.price || 0) * 100);
  if (!paise) return "—";
  return `₹${(paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}