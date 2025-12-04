import React from 'react';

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
  OFFERED = 'OFFERED', // Received at least one offer
  AWAITING_PAYMENT = 'AWAITING_PAYMENT',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REMOVED = 'REMOVED' // For operators when another is selected
}

export enum OfferStatus {
  PENDING = 'PENDING',
  OFFERED = 'OFFERED',
  SELECTED = 'SELECTED',
  DECLINED = 'DECLINED', // Manual or auto-declined on selection
  ASSIGNED = 'ASSIGNED', // After payment success
  AUTO_DECLINED = 'AUTO-DECLINED' // Final state for others
}

export enum BookingStatus {
  PENDING = 'Pending Operator Approval',
  CONFIRMED = 'Confirmed',
  PRE_FLIGHT = 'Pre-Flight Checks',
  DISPATCHED = 'Dispatched',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled', // General Cancelled state
  CANCEL_REQUESTED = 'Cancel Requested', // User requested, waiting for admin/system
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
  email: string; // Used as unique ID internally, mapped from phone for MVP
  password?: string; // Mock password
  role: UserRole;
  phone?: string;
  
  // Operator Specifics
  gstNumber?: string;
  companyName?: string;
  companyAddress?: string;
  primaryContactName?: string;
  isOnline?: boolean; // Operator visibility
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
  dgcaLicenseNumber: string; // Mock upload
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  submittedAt: string;
}

export interface FleetAircraft {
    id: string;
    operatorId: string;
    modelName: string;
    type: AircraftType;
    registrationNumber: string; // Tail number
    seatingCapacity: number;
    range: string; // e.g., "2000 nm"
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

// 1. CUSTOMER APPLICATION (Custom Charter)
export interface CharterApplication {
  id: string;
  customerId: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  time: string;
  
  // Return / Round Trip Logic
  tripType: 'One-Way' | 'Round-Trip';
  returnDate?: string;
  returnTime?: string;

  passengers: number;
  aircraftType: AircraftType;
  notes?: string;
  status: ApplicationStatus;
  createdAt: string;
}

// 2. AIRLINE OFFER (For Charter)
export interface AirlineOffer {
  id: string;
  applicationId: string;
  operatorId: string;
  operatorName: string;
  aircraftName: string;
  aircraftType: AircraftType;
  seats: number;
  departureTime: string; // Availability
  baseCost: number;
  finalPrice: number;
  notes?: string;
  amenities?: string[];
  photos?: string[];
  status: OfferStatus;
  declineReason?: string;
  createdAt: string;
  validUntil?: string; // ISO string for expiration
}

// 3. FLIGHT LISTING (Direct Booking / Empty Legs)
export interface FlightListing {
  id: string;
  operatorId: string;
  operatorName: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  
  // Round Trip Details
  tripType?: 'One-Way' | 'Round-Trip';
  returnDate?: string;
  returnDepartureTime?: string;
  returnArrivalTime?: string;

  aircraftType: AircraftType;
  aircraftName: string;
  totalSeats: number;
  availableSeats: number;
  pricePerSeat: number; // or total charter price
  isCharter: boolean; // true = whole plane, false = per seat
}

// 4. FINAL CONFIRMED BOOKING (Generated after payment)
export interface Booking {
  id: string;
  applicationId?: string; // Link back to RFQ app
  flightListingId?: string; // Link back to Direct Booking
  customerId: string;
  operatorId?: string;
  aircraftId?: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  time?: string;
  
  // Round Trip Info
  flightType: 'One-Way' | 'Round-Trip';
  returnDate?: string;
  returnTime?: string;

  passengers: number;
  totalAmount: number;
  status: BookingStatus;
  createdAt: string;
  
  // Detailed Booking Info
  passengerManifest?: Passenger[];
  baggageDetails?: string;
  specialRequests?: string;
  medicalRequirements?: string;
  fboTerminal?: string;
  addOns?: string[];
  
  // Confirmed Offer Details
  confirmedAircraft?: string;
  confirmedOperator?: string;
  
  // System Automation
  reminderSent?: boolean;

  // Cancellation & Refund Fields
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
  icon: React.ElementType;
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