export function formatBDT(amount) {
  const num = amount === null || amount === undefined || amount === "" ? NaN : Number(amount);
  if (!Number.isFinite(num)) return "—";
  return `${num.toLocaleString("en-BD")} BDT`;
}

export function formatGuestCount(value) {
  const count = Number(value);
  if (!Number.isInteger(count) || count < 0) return "—";
  return `${count.toLocaleString("en-BD")} ${count === 1 ? "guest" : "guests"}`;
}

export function formatDate(dateVal) {
  if (!dateVal) return "—";
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getDashboardPath(role) {
  if (role === "admin") return "/dashboard/admin";
  if (role === "manager") return "/dashboard/manager";
  return "/dashboard/customer";
}

export const EVENT_STAGES = [
  { key: "confirmed", label: "Confirmed", desc: "Manager accepted your request" },
  { key: "preparation", label: "Preparation", desc: "Sourcing ingredients & prep" },
  { key: "in_progress", label: "In Progress", desc: "Catering service live at event" },
  { key: "completed", label: "Completed", desc: "Service delivered; payment unlocked" },
];
