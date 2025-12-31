export function formatDateTime(datetime) {
  const date = new Date(datetime);

  return {
    day: date.getDate(),
    month: date.toLocaleString("fr-FR", { month: "short" }),
    year: date.getFullYear(),
    time: date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}
