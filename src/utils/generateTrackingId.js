export default function generateTrackingId() {
  const digits = Math.floor(100000 + Math.random() * 900000);

  return `TRK-${digits}`;
}
