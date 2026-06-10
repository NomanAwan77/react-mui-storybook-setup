export type VisitHistoryItem = {
  id: string;
  petName: string;
  date: string;
  time: string;
  location: string;
  medicationName?: string;
  dosage?: string;
  quantity?: string;
  instructions?: string;
  refills?: string;
};

export type InvoiceRow = {
  id: string;
  invoiceId: string;
  date: string;
  amount: string;
  status: "PAID" | "UNPAID";
  petImage?: string;
  petName?: string;
  clinicName?: string;
  appointmentType?: string;
  subtotal?: string;
  tax?: string;
  discount?: string;
  balanceDue?: string;
};

export type TransactionRecord = {
  id: string;
  transactionId: string;
  date: string;
  amount: string;
  balance: string;
  balanceHighlight?: boolean;
};

export type VaccineRecord = {
  id: string;
  date: string;
  vaccine: string;
  nextBooster: string;
  isOverdue?: boolean;
};

export type UploadedFile = {
  id: string;
  name: string;
  size: string;
  file?: File;
};

export type PetProfile = {
  id: string;
  name: string;
  species: string;
  breed?: string;
  sex?: string;
  weight?: string;
  birthDate?: string;
  microchip?: string;
  image?: string;
};

export type PetItem = {
  id: string;
  name: string;
  species: string;
  breed?: string;
  image?: string;
};

export type IconSelectOption = {
  label: string;
  value: string;
  image: string;
};
export type PetSelectOption = {
  label: string;
  value: string;
  image: string;
};

export type ClinicLocation = {
  locationId: number;
  webLocationId: number;
  name: string;
  latitude: string;
  longitude: string;
  address: string;
  city: string;
  state: string;
  zipCode: number;
  timeZoneStr: string;
  lfSvcsBoarding: string;
  lfSvcsDayplay: string;
  lfSvcsGrooming: string;
  lfSvcsBathing: string;
  lfSvcsPetfood: string;
  bookingType: string;
  dvmSelectionTypeId: number | null;
  dvmSelectionTypeName: string;
  locationMarket: string;
  openDate: string;
  dvmRules: Record<string, unknown>[];
};

export type SelectedClinicLocation = Pick<ClinicLocation, "locationId" | "name">;

export type User = {
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  exponentJobTitle: string,
  exponentLocation: string
}
export interface APIResult<T = unknown> {
  success: boolean;
  message: string;
  result_data: T | null;
  errors: unknown;
}
