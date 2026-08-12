import { create } from "zustand";

export type EventType =
  | "Wedding"
  | "Corporate Event"
  | "Private Party"
  | "Birthday Celebration"
  | "Other";

export type EventInquiryForm = {
  eventType: EventType | "";
  date: string;
  guestCount: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  packageId: string;
};

type EventInquiryState = {
  form: EventInquiryForm;
  isConfirmed: boolean;
  referenceCode: string;
  setField: <K extends keyof EventInquiryForm>(
    field: K,
    value: EventInquiryForm[K]
  ) => void;
  submitInquiry: () => void;
  resetInquiry: () => void;
};

const initialForm: EventInquiryForm = {
  eventType: "",
  date: "",
  guestCount: "",
  name: "",
  phone: "",
  email: "",
  message: "",
  packageId: "",
};

function generateReferenceCode(): string {
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `MEHFIL-EVT-${random}`;
}

export const useEventInquiryStore = create<EventInquiryState>()((set) => ({
  form: initialForm,
  isConfirmed: false,
  referenceCode: "",
  setField: (field, value) =>
    set((state) => ({ form: { ...state.form, [field]: value } })),
  submitInquiry: () =>
    set({ isConfirmed: true, referenceCode: generateReferenceCode() }),
  resetInquiry: () =>
    set({ form: initialForm, isConfirmed: false, referenceCode: "" }),
}));
