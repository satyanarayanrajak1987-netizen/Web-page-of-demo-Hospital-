export type Language = 'en' | 'hi';
export type ThemeMode = 'light' | 'dark';

export type PageId =
  | 'home'
  | 'about'
  | 'departments'
  | 'doctors'
  | 'facilities'
  | 'appointments'
  | 'emergency'
  | 'gallery'
  | 'contact'
  | 'admin-login'
  | 'admin-dashboard';

export interface HospitalSettings {
  hospitalName: string;
  hospitalNameHi: string;
  tagline: string;
  taglineHi: string;
  location: string;
  locationHi: string;
  address: string;
  addressHi: string;
  bedCapacity: number;
  emergencyHours: string;
  phone: string;
  phoneHi: string;
  whatsappVerified: boolean;
  whatsappNumber: string;
  emailVerified: boolean;
  email: string;
  emailHi: string;
}

export interface Department {
  id: string;
  icon: string;
  nameEn: string;
  nameHi: string;
  shortEn: string;
  shortHi: string;
  servicesEn: string[];
  servicesHi: string[];
}

export interface Doctor {
  id: string;
  name: string;
  nameHi: string;
  departmentId: string;
  departmentName: string;
  qualification: string;
  specialization: string;
  specializationHi: string;
  timings: string;
  available: boolean;
  isSample: boolean;
}

export interface Facility {
  id: string;
  icon: string;
  nameEn: string;
  nameHi: string;
  categoryEn: string;
  categoryHi: string;
  descEn: string;
  descHi: string;
  availabilityEn: string;
  availabilityHi: string;
}

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
export type PaymentStatus = 'Paid' | 'Pay at Hospital';
export type PaymentMethod = 'UPI' | 'Card' | 'NetBanking' | 'Pay at Counter';

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  doctor: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
  status: AppointmentStatus;
  consultationFee: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  paymentRef?: string;
  paidAt?: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  categoryEn: string;
  categoryHi: string;
  titleEn: string;
  titleHi: string;
  captionEn: string;
  captionHi: string;
}

export interface ActivityEntry {
  id: string;
  summary: string;
  timestamp: string;
}

export interface AdminSession {
  username: string;
  loggedInAt: string;
}
