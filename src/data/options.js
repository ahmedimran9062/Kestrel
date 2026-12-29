export const cities = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Hyderabad",
  "Quetta",
];

export const categories = [
  "Clothing",
  "Documents",
  "Electronics",
  "Food",
  "Other",
];

export const statusOptions = [
  "Pending",
  "Picked up",
  "In transit",
  "Out for delivery",
  "Delivered",
];
export const allStatuses = [
  "Pending",
  "Picked up",
  "In transit",
  "Out for delivery",
  "Delivered",
  "Cancelled",
];

export const deliveryTypes = [
  {
    value: "Standard",
    name: "Standard",
    note: "3 to 4 days",
    price: "PKR 200 + 100 per kg",
  },
  {
    value: "Express",
    name: "Express",
    note: "Next day",
    price: "PKR 400 + 150 per kg",
  },
];

export const services = [
  {
    name: "Standard delivery",
    time: "3 to 4 days",
    price: "From PKR 300",
    text: "Door-to-door between major cities. The price depends on the weight of your parcel.",
  },
  {
    name: "Express delivery",
    time: "Next day",
    price: "From PKR 550",
    text: "Picked up and delivered a day earlier, for parcels that can't wait.",
  },
  {
    name: "Parcel tracking",
    time: "No account needed",
    price: "Free",
    text: "Anyone with a tracking ID can follow a parcel from pickup to delivery.",
  },
];
export const statusNotes = {
  Pending: "Booking received.",
  "Picked up": "Collected from the sender.",
  "In transit": "On the way to the destination city.",
  "Out for delivery": "Out for delivery today.",
  Delivered: "Delivered to the receiver.",
};
