# Kestrel

A courier web app for booking and tracking parcels between cities in Pakistan.

**Live demo:** [kestrel-courier.vercel.app](https://kestrel-courier.vercel.app)

## Product Vision

Sending a parcel often means not knowing what it will cost, when it will arrive, or where it is after you hand it over. Kestrel answers all three: the sender sees the price and arrival date before booking, and anyone with the tracking ID can follow the parcel without an account.

**Target users:** Individuals and small businesses shipping parcels between cities in Pakistan, plus recipients who want to check delivery status without creating an account.

## Unique Selling Point

**Know the price and arrival date before you book, and share live tracking with one link.**

Unlike existing courier apps that separate rate calculators from booking or force recipients to sign up to track packages, Kestrel puts pricing, ETA, and shareable tracking in one place:

- **Live price:** the total updates as you enter the weight and choose a delivery type, with the breakdown shown.
- **Estimated delivery date:** shown while booking and on the tracking page.
- **One-click tracking link:** copy it and send it to the receiver. No sign-up needed to open it.

## Features

### Everyone

- Track a parcel by its tracking ID
- Delivery progress through five stages: Pending, Picked up, In transit, Out for delivery, Delivered
- Timeline of updates with notes

### Customers

- Register, log in, log out, and stay logged in after a refresh
- Book a shipment (sender, receiver, weight, category, Standard or Express)
- Automatic price and tracking ID
- View only their own shipments, search them and filter by status
- Cancel a shipment while it is still Pending

### Admins

- Summary of total, pending, in transit and delivered shipments, plus revenue
- View all shipments
- Update a shipment's status with a short note
- Delete shipments

## Pricing

| Delivery type | Price                    | Arrival     |
| ------------- | ------------------------ | ----------- |
| Standard      | PKR 200 + PKR 100 per kg | 3 to 4 days |
| Express       | PKR 400 + PKR 150 per kg | Next day    |

## Tech Stack

- React with Vite
- React Router
- Context API with useReducer
- Firebase Authentication (email and password)
- **Database:** Cloud Firestore

## Routes

| Route                          | Access          |
| ------------------------------ | --------------- |
| `/`                            | Everyone        |
| `/track`, `/track/:trackingId` | Everyone        |
| `/login`, `/register`          | Guests only     |
| `/dashboard`, `/dashboard/new` | Logged-in users |
| `/admin`                       | Admins only     |
| Any other address              | 404 page        |

## Setup

You need Node.js and npm.

```bash
git clone https://github.com/ahmedimran9062/Kestrel.git
cd Kestrel
npm install
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

### Using your own Firebase project

1. Create a project in the Firebase console.
2. Turn on **Authentication → Email/Password**.
3. Create a **Firestore** database.
4. Replace the config in `src/services/firebase.js` with your own.

New accounts are customers. To make an admin, open the user's document in the `users` collection and change `role` to `admin`.

## Project Structure

```
src/
  components/
    admin/       summary cards, shipments table, status form
    layout/      navbar, sidebar, footer, page layouts
    routes/      PublicRoute, PrivateRoute
    shipments/   tracking, booking and table pieces
    ui/          reusable components
  context/       AuthContext and ShipmentContext with their reducers
  data/          fixed lists such as cities and categories
  pages/         one folder or file per page
  services/      Firebase and localStorage
  utils/         price, tracking ID, dates, error messages
  App.jsx
  main.jsx
```

## Demo Accounts

| Role     | Email           | Password  |
| -------- | --------------- | --------- |
| Admin    | admin@email.com | admin@123 |
| Customer | demo@email.com  | user@123  |

## Screenshots

| Home                          | Tracking                           |
| ----------------------------- | ---------------------------------- |
| ![Home](screenshots/home.png) | ![Tracking](screenshots/track.png) |

| Login                           | Register                              |
| ------------------------------- | ------------------------------------- |
| ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

| Customer dashboard                      | New shipment                                  |
| --------------------------------------- | --------------------------------------------- |
| ![Dashboard](screenshots/dashboard.png) | ![New shipment](screenshots/new-shipment.png) |

| Admin panel                     |
| ------------------------------- |
| ![Admin](screenshots/admin.png) |
