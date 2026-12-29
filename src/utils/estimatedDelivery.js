import { formatDay } from "./formatDate";

function addDays(start, days) {
  const date = new Date(start);
  date.setDate(date.getDate() + days);
  return date;
}

export default function estimatedDelivery(service, start = Date.now()) {
  if (service === "Express") {
    return formatDay(addDays(start, 1));
  }

  return `${formatDay(addDays(start, 3))} to ${formatDay(addDays(start, 4))}`;
}
