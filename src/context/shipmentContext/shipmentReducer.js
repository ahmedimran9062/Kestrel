export const initialState = {
  shipments: [],
  filterStatus: "All statuses",
  searchQuery: "",
  loadedFor: null,
};

export function shipmentReducer(state, action) {
  switch (action.type) {
    case "SET_SHIPMENTS":
      return { ...state, shipments: action.payload, loadedFor: action.uid };

    case "ADD_SHIPMENT":
      return { ...state, shipments: [action.payload, ...state.shipments] };

    case "UPDATE_STATUS":
      return {
        ...state,
        shipments: state.shipments.map((shipment) =>
          shipment.id === action.payload.id
            ? {
                ...shipment,
                status: action.payload.status,
                events: [action.payload.event, ...shipment.events],
              }
            : shipment,
        ),
      };

    case "CANCEL_SHIPMENT":
      return {
        ...state,
        shipments: state.shipments.map((shipment) =>
          shipment.id === action.payload.id
            ? {
                ...shipment,
                status: "Cancelled",
                events: [action.payload.event, ...shipment.events],
              }
            : shipment,
        ),
      };

    case "DELETE_SHIPMENT":
      return {
        ...state,
        shipments: state.shipments.filter(
          (shipment) => shipment.id !== action.payload,
        ),
      };

    case "SET_FILTER":
      return { ...state, ...action.payload };

    default:
      return state;
  }
}
