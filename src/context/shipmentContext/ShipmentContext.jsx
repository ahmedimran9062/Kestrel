import { createContext, useContext, useEffect, useReducer } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  getDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import calculatePrice from "../../utils/priceCalculator";
import generateTrackingId from "../../utils/generateTrackingId";
import { formatDay, formatDayTime } from "../../utils/formatDate";
import { db } from "../../services/firebase";
import { useAuth } from "../authContext/AuthContext";
import { shipmentReducer, initialState } from "./shipmentReducer";

const ShipmentContext = createContext(null);

export function ShipmentProvider({ children }) {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(shipmentReducer, initialState);

  const uid = user?.uid;
  const role = user?.role;

  useEffect(() => {
    if (!uid) {
      dispatch({ type: "SET_SHIPMENTS", payload: [] });
      return;
    }

    async function loadShipments() {
      try {
        const shipmentsRef = collection(db, "shipments");
        const shipmentsQuery =
          role === "admin"
            ? shipmentsRef
            : query(shipmentsRef, where("customerId", "==", uid));

        const snapshot = await getDocs(shipmentsQuery);
        const list = snapshot.docs.map((item) => item.data());
        list.sort((a, b) => b.createdAt - a.createdAt);

        dispatch({ type: "SET_SHIPMENTS", payload: list, uid });
      } catch (err) {
        console.error(err);
        dispatch({ type: "SET_SHIPMENTS", payload: [], uid });
      }
    }

    loadShipments();
  }, [uid, role]);

  async function addShipment(form) {
    const now = new Date();

    const shipment = {
      ...form,
      id: generateTrackingId(),
      customerId: user.uid,
      customer: user.name || user.email,
      weight: Number(form.weight),
      price: calculatePrice(form.weight, form.service.toLowerCase()).total,
      status: "Pending",
      booked: formatDay(now),
      createdAt: now.getTime(),
      events: [
        {
          status: "Pending",
          time: formatDayTime(now),
          note: "Booking received.",
        },
      ],
    };

    await setDoc(doc(db, "shipments", shipment.id), shipment);
    dispatch({ type: "ADD_SHIPMENT", payload: shipment });

    return shipment.id;
  }

  async function cancelShipment(id) {
    const shipment = state.shipments.find((item) => item.id === id);

    if (!shipment || shipment.status !== "Pending") return;

    const event = {
      status: "Cancelled",
      time: formatDayTime(),
      note: "Cancelled by the customer.",
    };

    await updateDoc(doc(db, "shipments", id), {
      status: "Cancelled",
      events: [event, ...shipment.events],
    });
    dispatch({ type: "CANCEL_SHIPMENT", payload: { id, event } });
  }

  async function updateStatus(id, status, note) {
    const shipment = state.shipments.find((item) => item.id === id);

    const event = {
      status,
      time: formatDayTime(),
      note: note.trim() || `Status changed to ${status}.`,
    };

    await updateDoc(doc(db, "shipments", id), {
      status,
      events: [event, ...shipment.events],
    });
    dispatch({ type: "UPDATE_STATUS", payload: { id, status, event } });
  }

  async function deleteShipment(id) {
    await deleteDoc(doc(db, "shipments", id));
    dispatch({ type: "DELETE_SHIPMENT", payload: id });
  }
  function setFilter(values) {
    dispatch({ type: "SET_FILTER", payload: values });
  }
  async function findShipment(id) {
    const snap = await getDoc(doc(db, "shipments", id));
    return snap.exists() ? snap.data() : null;
  }

  return (
    <ShipmentContext.Provider
      value={{
        ...state,
        isLoading: Boolean(uid) && state.loadedFor !== uid,
        dispatch,
        addShipment,
        cancelShipment,
        updateStatus,
        deleteShipment,
        setFilter,
        findShipment,
      }}
    >
      {children}
    </ShipmentContext.Provider>
  );
}

export function useShipments() {
  const context = useContext(ShipmentContext);

  if (!context) {
    throw new Error("useShipments must be used inside <ShipmentProvider>");
  }

  return context;
}
