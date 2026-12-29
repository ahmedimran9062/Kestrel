export function formatDay(date = new Date()) {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function formatDayTime(date = new Date()) {
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${formatDay(date)}, ${time}`;
}
