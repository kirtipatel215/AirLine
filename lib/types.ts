
export enum UserRole {
  CUSTOMER = 'customer',
  OPERATOR = 'operator',
  ADMIN = 'admin',
}

export enum AircraftType {
  LIGHT_JET = 'Light Jet (4-6 Pax)',
  MIDSIZE_JET = 'Midsize Jet (7-9 Pax)',
  HEAVY_JET = 'Heavy Jet (10-16 Pax)',
  TURBOPROP = 'Turboprop (Short Runways)',
  HELICOPTER = 'Helicopter',
  AIR_AMBULANCE = 'Air Ambulance',
}

export enum ApplicationStatus {
  APPLIED = 'APPLIED',
  OFFERED = 'OFFERED',
  AWAITING_PAYMENT = 'AWAITING_PAYMENT',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REMOVED = 'REMOVED'
}

export enum OfferStatus {
  PENDING = 'PENDING',
  OFFERED = 'OFFERED',
  SELECTED = 'SELECTED',
  DECLINED = 'DECLINED',
  ASSIGNED = 'ASSIGNED',
  AUTO_DECLINED = 'AUTO-DECLINED'
}

export enum BookingStatus {
  PENDING = 'Pending Operator Approval',
  CONFIRMED = 'Confirmed',
  PRE_FLIGHT = 'Pre-Flight Checks',
  DISPATCHED = 'Dispatched',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
  CANCEL_REQUESTED = 'Cancel Requested',
  CANCELLED_BY_OPERATOR = 'Cancelled by Operator',
  REFUNDED = 'Refunded'
}

export enum ServiceCategory {
  PRIVATE_CHARTER = 'Private Charter',
  BUSINESS_TRAVEL = 'Corporate Business',
  WEDDING_EVENTS = 'Wedding Events',
  AIR_AMBULANCE = 'Air Ambulance',
  CARGO = 'Cargo Logistics',
  GOVT_POLITICAL = 'Government & Political',
}

export enum AircraftStatus {
  AVAILABLE = 'Available',
  MAINTENANCE = 'Maintenance',
  BOOKED = 'Booked',
  IN_FLIGHT = 'In Flight'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone?: string;
  gstNumber?: string;
  companyName?: string;
  companyAddress?: string;
  primaryContactName?: string;
  isOnline?: boolean;
  operatorApplicationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED' | null;
  createdAt: string;
}

export interface OperatorApplication {
  id: string;
  userId: string;
  companyName: string;
  companyAddress: string;
  contactName: string;
  contactPhone: string;
  dgcaLicenseNumber: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  submittedAt: string;
}

export interface FleetAircraft {
    id: string;
    operatorId: string;
    modelName: string;
    type: AircraftType;
    registrationNumber: string;
    seatingCapacity: number;
    range: string;
    amenities: string[];
    photos: string[];
    status: AircraftStatus;
    yearOfManufacture?: string;
    baseLocation?: string;
    insuranceExpiry?: string;
    createdAt: string;
}

export interface Passenger {
  name: string;
  age: number | '';
  gender?: 'Male' | 'Female' | 'Other' | '';
  passportNumber?: string;
}

export interface CharterApplication {
  id: string;
  customerId: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  time: string;
  tripType: 'One-Way' | 'Round-Trip';
  returnDate?: string;
  returnTime?: string;
  passengers: number;
  aircraftType: AircraftType;
  notes?: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface AirlineOffer {
  id: string;
  applicationId: string;
  operatorId: string;
  operatorName: string;
  aircraftName: string;
  aircraftType: AircraftType;
  seats: number;
  departureTime: string;
  baseCost: number;
  finalPrice: number;
  notes?: string;
  amenities?: string[];
  photos?: string[];
  status: OfferStatus;
  declineReason?: string;
  createdAt: string;
  validUntil?: string;
}

export interface FlightListing {
  id: string;
  operatorId: string;
  operatorName: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  tripType?: 'One-Way' | 'Round-Trip';
  returnDate?: string;
  returnDepartureTime?: string;
  returnArrivalTime?: string;
  aircraftType: AircraftType;
  aircraftName: string;
  totalSeats: number;
  availableSeats: number;
  pricePerSeat: number;
  isCharter: boolean;
}

export interface Booking {
  id: string;
  applicationId?: string;
  flightListingId?: string;
  customerId: string;
  operatorId?: string;
  aircraftId?: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  time?: string;
  flightType: 'One-Way' | 'Round-Trip';
  returnDate?: string;
  returnTime?: string;
  passengers: number;
  totalAmount: number;
  status: BookingStatus;
  createdAt: string;
  passengerManifest?: Passenger[];
  baggageDetails?: string;
  specialRequests?: string;
  medicalRequirements?: string;
  fboTerminal?: string;
  addOns?: string[];
  confirmedAircraft?: string;
  confirmedOperator?: string;
  reminderSent?: boolean;
  cancellationReason?: string;
  cancellationTimestamp?: string;
  refundAmount?: number;
  refundTransactionId?: string;
  adminNotes?: string;
}

export interface BookingFormData {
  passengers: Passenger[];
  baggageDescription: string;
  specialRequests: string;
  medicalRequirements: string;
  fboTerminal: string;
}

export interface ServiceFeature {
  icon: any;
  title: string;
  description: string;
  category: ServiceCategory;
  image: string;
}

export interface SupportTicket {
    id: string;
    userId: string;
    subject: string;
    message: string;
    status: 'OPEN' | 'RESOLVED';
    createdAt: string;
}
