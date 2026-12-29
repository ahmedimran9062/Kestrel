const keys = {
  "Pending": "pending",
  "Picked up": "picked",
  "In transit": "transit",
  "Out for delivery": "out",
  "Delivered": "delivered",
  "Cancelled": "cancelled",
};

export default function statusKey(status) {
  return keys[status];
}
