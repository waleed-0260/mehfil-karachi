import { create } from "zustand";

export type SeatingPreference = "Indoor Lounge" | "Open Rooftop";
export type ReservationTime = "Lunch" | "Dinner" | "Live Music Night";

export type ReservationForm = {
  date: string;
  time: ReservationTime | "";
  partySize: string;
  seating: SeatingPreference | "";
  name: string;
  phone: string;
  occasion: string;
};

type ReservationState = {
  form: ReservationForm;
  isConfirmed: boolean;
  referenceCode: string;
  setField: <K extends keyof ReservationForm>(
    field: K,
    value: ReservationForm[K]
  ) => void;
  confirmReservation: () => void;
  resetReservation: () => void;
};

const initialForm: ReservationForm = {
  date: "",
  time: "",
  partySize: "2",
  seating: "",
  name: "",
  phone: "",
  occasion: "",
};

function generateReferenceCode(): string {
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `MEHFIL-${random}`;
}

export const useReservationStore = create<ReservationState>()((set) => ({
  form: initialForm,
  isConfirmed: false,
  referenceCode: "",
  setField: (field, value) =>
    set((state) => ({ form: { ...state.form, [field]: value } })),
  confirmReservation: () =>
    set({ isConfirmed: true, referenceCode: generateReferenceCode() }),
  resetReservation: () =>
    set({ form: initialForm, isConfirmed: false, referenceCode: "" }),
}));
