import { User, Booking, UserRole, AircraftType, BookingStatus, CharterApplication, AirlineOffer, ApplicationStatus, OfferStatus, OperatorApplication, FlightListing, FleetAircraft, AircraftStatus, SupportTicket } from '../types';

// --- MOCK DATABASE GENERATORS ---

// Helper to generate dates
const getPastDate = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString().split('T')[0];
};

const getFutureDate = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
};

const getFutureTime = (minutes: number) => {
    return new Date(Date.now() + minutes * 60000).toISOString();
};

// 1. MOCK USERS (More data for Admin Panel)
const MOCK_USERS: User[] = [
  { 
      id: 'u1', name: 'Admin User', email: 'admin@vedanco.com', password: '123', 
      role: UserRole.ADMIN, phone: '9999999999', createdAt: getPastDate(100)
  },
  { 
      id: 'u2', name: 'Rahul Customer', email: 'customer@vedanco.com', password: '123', 
      role: UserRole.CUSTOMER, phone: '9876543211', createdAt: getPastDate(60) 
  },
  { 
      id: 'u3', name: 'SkyHigh Charters', email: 'operator@vedanco.com', password: '123', 
      role: UserRole.OPERATOR, companyName: 'SkyHigh Aviation Ltd', companyAddress: 'Hangar 4, Mumbai',
      primaryContactName: 'Capt. Mehta', gstNumber: '27AAAAA0000A1Z5', isOnline: true,
      operatorApplicationStatus: 'APPROVED', createdAt: getPastDate(90), phone: '9876543212'
  },
  { 
      id: 'u4', name: 'Deccan Wings', email: 'deccan@vedanco.com', password: '123', 
      role: UserRole.OPERATOR, companyName: 'Deccan Wings Pvt Ltd', companyAddress: 'Begumpet, Hyderabad',
      primaryContactName: 'Rajesh Reddy', isOnline: true,
      operatorApplicationStatus: 'APPROVED', createdAt: getPastDate(85), phone: '9876543213'
  },
  { 
      id: 'u5', name: 'Amit Shah (User)', email: 'amit@gmail.com', password: '123', 
      role: UserRole.CUSTOMER, phone: '9876543214', createdAt: getPastDate(30)
  },
  { 
      id: 'u6', name: 'Priya Kapoor', email: 'priya@corp.com', password: '123', 
      role: UserRole.CUSTOMER, phone: '9876543215', createdAt: getPastDate(10)
  },
  {
      id: 'u7', name: 'Royal Jets India', email: 'royal@vedanco.com', password: '123',
      role: UserRole.OPERATOR, companyName: 'Royal Jets India', companyAddress: 'Delhi Airport',
      primaryContactName: 'Vikram Singh', isOnline: false, operatorApplicationStatus: 'APPROVED',
      createdAt: getPastDate(40), phone: '9876543216'
  }
];

// 2. MOCK FLEET
const MOCK_FLEET: FleetAircraft[] = [
    {
        id: 'FLT_01', operatorId: 'u3', modelName: 'Citation CJ2', registrationNumber: 'VT-SKY',
        type: AircraftType.LIGHT_JET, seatingCapacity: 6, range: '1300 nm',
        amenities: ['Wi-Fi', 'Bar'], photos: ['https://images.unsplash.com/photo-1540962351504-03099e0a754b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
        status: AircraftStatus.AVAILABLE, baseLocation: 'Mumbai', createdAt: getPastDate(90)
    },
    {
        id: 'FLT_02', operatorId: 'u3', modelName: 'Learjet 60', registrationNumber: 'VT-ROC',
        type: AircraftType.MIDSIZE_JET, seatingCapacity: 8, range: '2400 nm',
        amenities: ['Wi-Fi', 'Hot Meal'], photos: ['https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
        status: AircraftStatus.MAINTENANCE, baseLocation: 'Delhi', createdAt: getPastDate(80)
    },
    {
        id: 'FLT_03', operatorId: 'u4', modelName: 'Gulfstream G650', registrationNumber: 'VT-GUL',
        type: AircraftType.HEAVY_JET, seatingCapacity: 14, range: '7000 nm',
        amenities: ['Bedroom', 'Shower', 'Sat Phone'], photos: ['https://images.unsplash.com/photo-1569629743817-70d8db6c323b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
        status: AircraftStatus.BOOKED, baseLocation: 'Hyderabad', createdAt: getPastDate(50)
    },
    {
        id: 'FLT_04', operatorId: 'u7', modelName: 'Bell 429', registrationNumber: 'VT-HEL',
        type: AircraftType.HELICOPTER, seatingCapacity: 6, range: '400 nm',
        amenities: ['AC', 'Leather Seats'], photos: ['https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
        status: AircraftStatus.AVAILABLE, baseLocation: 'Delhi', createdAt: getPastDate(20)
    }
];

// 3. MOCK BOOKINGS (Comprehensive Statuses)
const MOCK_BOOKINGS: Booking[] = [
    {
        id: 'BKG_1001', customerId: 'u2', operatorId: 'u3', confirmedOperator: 'SkyHigh Charters',
        confirmedAircraft: 'Citation CJ2', fromLocation: 'Mumbai', toLocation: 'Goa',
        date: getPastDate(5), time: '14:00', passengers: 4, totalAmount: 450000,
        status: BookingStatus.COMPLETED, createdAt: getPastDate(10), flightType: 'One-Way', reminderSent: true
    },
    {
        id: 'BKG_1002', customerId: 'u5', operatorId: 'u4', confirmedOperator: 'Deccan Wings',
        confirmedAircraft: 'Gulfstream G650', fromLocation: 'Delhi', toLocation: 'London',
        date: getFutureDate(2), time: '06:00', passengers: 8, totalAmount: 6500000,
        status: BookingStatus.CONFIRMED, createdAt: getPastDate(2), flightType: 'One-Way', reminderSent: false
    },
    {
        id: 'BKG_1003', customerId: 'u6', operatorId: 'u3', confirmedOperator: 'SkyHigh Charters',
        confirmedAircraft: 'Learjet 60', fromLocation: 'Bangalore', toLocation: 'Maldives',
        date: getFutureDate(5), time: '10:00', returnDate: getFutureDate(8), passengers: 6, totalAmount: 1800000,
        status: BookingStatus.PENDING, createdAt: getPastDate(1), flightType: 'Round-Trip', reminderSent: false
    },
    {
        id: 'BKG_1004', customerId: 'u2', operatorId: 'u7', confirmedOperator: 'Royal Jets India',
        confirmedAircraft: 'Bell 429', fromLocation: 'Dehradun', toLocation: 'Kedarnath',
        date: getFutureDate(10), time: '08:00', passengers: 5, totalAmount: 350000,
        status: BookingStatus.CANCEL_REQUESTED, createdAt: getPastDate(3), flightType: 'One-Way', reminderSent: false,
        cancellationReason: 'Bad Weather Forecast', refundAmount: 315000
    },
    {
        id: 'BKG_1005', customerId: 'u5', operatorId: 'u4', confirmedOperator: 'Deccan Wings',
        confirmedAircraft: 'Legacy 650', fromLocation: 'Mumbai', toLocation: 'Dubai',
        date: getPastDate(20), time: '18:00', passengers: 2, totalAmount: 2200000,
        status: BookingStatus.CANCELLED, createdAt: getPastDate(25), flightType: 'One-Way', reminderSent: false,
        cancellationReason: 'Personal Emergency', refundAmount: 1980000, refundTransactionId: 'TXN_REF_9988'
    }
];

const MOCK_APPLICATIONS: CharterApplication[] = [
    {
        id: 'APP_001', customerId: 'u2', fromLocation: 'Mumbai', toLocation: 'Delhi',
        date: getFutureDate(3), time: '10:00', passengers: 4, aircraftType: AircraftType.LIGHT_JET,
        tripType: 'One-Way',
        status: ApplicationStatus.OFFERED, createdAt: getPastDate(1)
    },
    {
        id: 'APP_002', customerId: 'u2', fromLocation: 'Chennai', toLocation: 'Bangalore',
        date: getFutureDate(5), time: '09:00', returnDate: getFutureDate(7), returnTime: '18:00', 
        tripType: 'Round-Trip', passengers: 3, aircraftType: AircraftType.TURBOPROP,
        status: ApplicationStatus.APPLIED, createdAt: getPastDate(0)
    }
];

const MOCK_OFFERS: AirlineOffer[] = [
    {
        id: 'OFF_001', applicationId: 'APP_001', operatorId: 'u3', operatorName: 'SkyHigh Charters',
        aircraftName: 'Citation CJ2', aircraftType: AircraftType.LIGHT_JET, seats: 6, departureTime: '10:30',
        baseCost: 400000, finalPrice: 450000, status: OfferStatus.OFFERED,
        amenities: ['Wi-Fi', 'Bar'], photos: ['https://images.unsplash.com/photo-1540962351504-03099e0a754b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
        createdAt: getPastDate(0), validUntil: getFutureTime(30)
    }
];

const MOCK_SUPPORT_TICKETS: SupportTicket[] = [
    { id: 'TKT-101', userId: 'u3', subject: 'Payout Delay', message: 'The payment for Booking #BKG_1001 is pending.', status: 'OPEN', createdAt: getPastDate(2) },
    { id: 'TKT-102', userId: 'u2', subject: 'Invoice Request', message: 'Need GST invoice for last trip.', status: 'RESOLVED', createdAt: getPastDate(10) }
];

// --- UPDATED MOCK FLIGHT LISTINGS (Diverse One-Way & Round-Trip) ---
const MOCK_FLIGHT_LISTINGS: FlightListing[] = [
    {
        id: 'FL_001', operatorId: 'u3', operatorName: 'SkyHigh Charters', fromLocation: 'Mumbai', toLocation: 'Goa',
        date: getFutureDate(1), departureTime: '08:00', arrivalTime: '09:00',
        tripType: 'One-Way',
        aircraftType: AircraftType.LIGHT_JET, aircraftName: 'Citation CJ2', totalSeats: 6, availableSeats: 6,
        pricePerSeat: 450000, isCharter: true
    },
    {
        id: 'FL_002', operatorId: 'u4', operatorName: 'Deccan Wings', fromLocation: 'Bangalore', toLocation: 'Chennai',
        date: getFutureDate(2), departureTime: '09:30', arrivalTime: '10:15',
        tripType: 'Round-Trip', returnDate: getFutureDate(2), returnDepartureTime: '18:00', returnArrivalTime: '18:45',
        aircraftType: AircraftType.TURBOPROP, aircraftName: 'King Air C90', totalSeats: 6, availableSeats: 3,
        pricePerSeat: 45000, isCharter: false
    },
    {
        id: 'FL_003', operatorId: 'u3', operatorName: 'SkyHigh Charters', fromLocation: 'Delhi', toLocation: 'Dubai',
        date: getFutureDate(3), departureTime: '10:00', arrivalTime: '12:30',
        tripType: 'One-Way',
        aircraftType: AircraftType.HEAVY_JET, aircraftName: 'Gulfstream G650', totalSeats: 14, availableSeats: 12,
        pricePerSeat: 350000, isCharter: false
    },
    {
        id: 'FL_004', operatorId: 'u4', operatorName: 'Deccan Wings', fromLocation: 'Mumbai', toLocation: 'Surat',
        date: getFutureDate(1), departureTime: '07:00', arrivalTime: '07:45',
        tripType: 'Round-Trip', returnDate: getFutureDate(1), returnDepartureTime: '19:00', returnArrivalTime: '19:45',
        aircraftType: AircraftType.HELICOPTER, aircraftName: 'Bell 429', totalSeats: 5, availableSeats: 5,
        pricePerSeat: 250000, isCharter: true
    },
    {
        id: 'FL_005', operatorId: 'u3', operatorName: 'SkyHigh Charters', fromLocation: 'Delhi', toLocation: 'Mumbai',
        date: getFutureDate(0), departureTime: '16:00', arrivalTime: '18:00',
        tripType: 'One-Way',
        aircraftType: AircraftType.MIDSIZE_JET, aircraftName: 'Learjet 60', totalSeats: 8, availableSeats: 2,
        pricePerSeat: 95000, isCharter: false
    },
    {
        id: 'FL_006', operatorId: 'u7', operatorName: 'Royal Jets India', fromLocation: 'Dehradun', toLocation: 'Kedarnath',
        date: getFutureDate(5), departureTime: '06:00', arrivalTime: '06:40',
        tripType: 'Round-Trip', returnDate: getFutureDate(5), returnDepartureTime: '10:00', returnArrivalTime: '10:40',
        aircraftType: AircraftType.HELICOPTER, aircraftName: 'Agusta 119', totalSeats: 5, availableSeats: 4,
        pricePerSeat: 20000, isCharter: false
    }
];

// --- STORE SERVICE ---

class StoreService {
  private users: User[] = MOCK_USERS;
  private bookings: Booking[] = MOCK_BOOKINGS;
  private applications: CharterApplication[] = MOCK_APPLICATIONS;
  private offers: AirlineOffer[] = MOCK_OFFERS;
  private flightListings: FlightListing[] = MOCK_FLIGHT_LISTINGS;
  private operatorApplications: OperatorApplication[] = [];
  private fleet: FleetAircraft[] = MOCK_FLEET;
  private supportTickets: SupportTicket[] = MOCK_SUPPORT_TICKETS;
  private currentUser: User | null = null;

  constructor() {
      // No extra initialization needed
  }

  // --- AUTH & ROLE MANAGEMENT ---
  login(email: string, password: string): { user: User | null, redirect: string } {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      let redirect = '/';
      switch(user.role) {
          case UserRole.ADMIN: redirect = 'admin-dashboard'; break;
          case UserRole.OPERATOR: redirect = 'operator-dashboard'; break;
          case UserRole.CUSTOMER: redirect = 'customer-dashboard'; break;
      }
      return { user, redirect };
    }
    return { user: null, redirect: '/' };
  }
  
  loginWithPhone(phone: string): { user: User | null, redirect: string } {
      let user = this.users.find(u => u.phone === phone);
      if (user) {
          this.currentUser = user;
          let redirect = '/';
          switch(user.role) {
              case UserRole.ADMIN: redirect = 'admin-dashboard'; break;
              case UserRole.OPERATOR: redirect = 'operator-dashboard'; break;
              case UserRole.CUSTOMER: redirect = 'customer-dashboard'; break;
      }
          return { user, redirect };
      }
      return { user: null, redirect: '/' };
  }

  register(userData: { name: string, email: string, password?: string, phone?: string }): User {
    const newUser: User = {
        id: `u${Date.now()}`,
        ...userData,
        role: UserRole.CUSTOMER,
        createdAt: new Date().toISOString(),
        operatorApplicationStatus: null
    };
    this.users.push(newUser);
    this.currentUser = newUser;
    return newUser;
  }

  logout() {
    this.currentUser = null;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  updateOperatorProfile(userId: string, data: Partial<User>) {
      const userIndex = this.users.findIndex(u => u.id === userId);
      if (userIndex > -1) {
          this.users[userIndex] = { ...this.users[userIndex], ...data };
          if (this.currentUser?.id === userId) {
              this.currentUser = this.users[userIndex];
          }
      }
  }

  // --- ADMIN METHODS (CRUD) ---
  getAllUsers(): User[] {
      return this.users;
  }

  updateUser(id: string, data: Partial<User>): void {
      const idx = this.users.findIndex(u => u.id === id);
      if (idx !== -1) {
          this.users[idx] = { ...this.users[idx], ...data };
      }
  }

  deleteUser(userId: string): void {
      this.users = this.users.filter(u => u.id !== userId);
  }
  
  getAllBookings(): Booking[] {
      return this.bookings;
  }

  updateBooking(id: string, data: Partial<Booking>): void {
      const idx = this.bookings.findIndex(b => b.id === id);
      if (idx !== -1) {
          this.bookings[idx] = { ...this.bookings[idx], ...data };
      }
  }

  deleteBooking(bookingId: string): void {
      this.bookings = this.bookings.filter(b => b.id !== bookingId);
  }

  getAllFleet(): FleetAircraft[] {
      return this.fleet;
  }

  updateFleet(id: string, data: Partial<FleetAircraft>): void {
      const idx = this.fleet.findIndex(f => f.id === id);
      if (idx !== -1) {
          this.fleet[idx] = { ...this.fleet[idx], ...data };
      }
  }

  deleteAircraft(aircraftId: string): void {
      this.fleet = this.fleet.filter(f => f.id !== aircraftId);
  }

  getAllSupportTickets(): SupportTicket[] {
      return this.supportTickets;
  }

  resolveSupportTicket(ticketId: string): void {
      const t = this.supportTickets.find(ti => ti.id === ticketId);
      if(t) t.status = 'RESOLVED';
  }

  // --- ROLE UPGRADE SYSTEM ---
  submitOperatorApplication(data: { userId: string, companyName: string, companyAddress: string, contactName: string, contactPhone: string, dgca: string }): void {
      const newOpApp: OperatorApplication = {
          id: `OPAPP_${Date.now()}`,
          userId: data.userId,
          companyName: data.companyName,
          companyAddress: data.companyAddress,
          contactName: data.contactName,
          contactPhone: data.contactPhone,
          dgcaLicenseNumber: data.dgca,
          status: 'PENDING',
          submittedAt: new Date().toISOString()
      };
      this.operatorApplications.push(newOpApp);
      const user = this.users.find(u => u.id === data.userId);
      if (user) {
          user.operatorApplicationStatus = 'PENDING';
      }
  }

  getPendingOperatorApplications(): OperatorApplication[] {
      return this.operatorApplications.filter(app => app.status === 'PENDING');
  }

  approveOperatorApplication(applicationId: string): void {
      const app = this.operatorApplications.find(a => a.id === applicationId);
      if (app) {
          app.status = 'APPROVED';
          const user = this.users.find(u => u.id === app.userId);
          if (user) {
              user.role = UserRole.OPERATOR;
              user.operatorApplicationStatus = 'APPROVED';
              user.companyName = app.companyName;
              user.companyAddress = app.companyAddress;
              user.primaryContactName = app.contactName;
              user.isOnline = true;
          }
      }
  }

  rejectOperatorApplication(applicationId: string): void {
    const app = this.operatorApplications.find(a => a.id === applicationId);
    if (app) {
        app.status = 'REJECTED';
        const user = this.users.find(u => u.id === app.userId);
        if (user) user.operatorApplicationStatus = 'REJECTED';
    }
  }

  // --- CUSTOMER BOOKING WORKFLOW ---
  createApplication(appData: Omit<CharterApplication, 'id' | 'status' | 'createdAt'>): CharterApplication {
      const newApp: CharterApplication = {
          ...appData,
          id: `APP_${Date.now().toString().slice(-6)}`,
          status: ApplicationStatus.APPLIED,
          createdAt: new Date().toISOString()
      };
      this.applications.unshift(newApp);
      return newApp;
  }

  getUserApplications(userId: string): CharterApplication[] {
      return this.applications.filter(a => a.customerId === userId);
  }

  getUserBookings(userId: string): Booking[] {
      return this.bookings.filter(b => b.customerId === userId);
  }

  // --- OPERATOR OFFER SYSTEM ---
  getOpenApplications(): CharterApplication[] {
      return this.applications.filter(a => 
        a.status === ApplicationStatus.APPLIED || 
        a.status === ApplicationStatus.OFFERED
      );
  }

  createOffer(offerData: Omit<AirlineOffer, 'id' | 'status' | 'createdAt' | 'validUntil'>): AirlineOffer {
      const newOffer: AirlineOffer = {
          ...offerData,
          id: `OFF_${Date.now().toString().slice(-6)}`,
          status: OfferStatus.OFFERED,
          amenities: ['Wi-Fi', 'Bar', 'Hot Meal'],
          photos: ['https://images.unsplash.com/photo-1540962351504-03099e0a754b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
          createdAt: new Date().toISOString(),
          validUntil: getFutureTime(30)
      };
      this.offers.push(newOffer);

      const appIndex = this.applications.findIndex(a => a.id === offerData.applicationId);
      if (appIndex !== -1) {
          this.applications[appIndex].status = ApplicationStatus.OFFERED;
      }
      return newOffer;
  }

  getOffersByApplicationId(appId: string): AirlineOffer[] {
      return this.offers.filter(o => o.applicationId === appId);
  }
  
  getOperatorOffers(operatorId: string): AirlineOffer[] {
      return this.offers.filter(o => o.operatorId === operatorId);
  }

  getOperatorBookings(operatorId: string): Booking[] {
      return this.bookings.filter(b => b.operatorId === operatorId);
  }

  getFlightListingsByOperator(operatorId: string): FlightListing[] {
      return this.flightListings.filter(f => f.operatorId === operatorId);
  }

  addFlightListing(listing: Omit<FlightListing, 'id'>): FlightListing {
      const newListing = {
          ...listing,
          id: `FL_${Date.now().toString().slice(-6)}`
      };
      this.flightListings.push(newListing);
      return newListing;
  }

  // --- FLEET MANAGEMENT ---
  getOperatorFleet(operatorId: string): FleetAircraft[] {
      return this.fleet.filter(f => f.operatorId === operatorId);
  }

  addAircraftToFleet(aircraft: Omit<FleetAircraft, 'id' | 'createdAt'>): FleetAircraft {
      const newAircraft = {
          ...aircraft,
          id: `JET_${Date.now().toString().slice(-6)}`,
          createdAt: new Date().toISOString()
      };
      this.fleet.push(newAircraft);
      return newAircraft;
  }

  updateAircraftStatus(aircraftId: string, status: AircraftStatus) {
      const aircraft = this.fleet.find(a => a.id === aircraftId);
      if (aircraft) aircraft.status = status;
  }

  // --- SELECTION & AUTO-DECLINE ---
  selectOffer(offerId: string): void {
      const selectedOffer = this.offers.find(o => o.id === offerId);
      if (!selectedOffer) return;

      const appIndex = this.applications.findIndex(a => a.id === selectedOffer.applicationId);
      if (appIndex === -1) return;

      this.applications[appIndex].status = ApplicationStatus.AWAITING_PAYMENT;

      this.offers.forEach(offer => {
          if (offer.applicationId === selectedOffer.applicationId) {
              if (offer.id === offerId) {
                  offer.status = OfferStatus.SELECTED;
              } else {
                  offer.status = OfferStatus.AUTO_DECLINED;
                  offer.declineReason = "Another airline offer was selected by the customer";
              }
          }
      });
  }

  // --- DIRECT SEARCH ---
  searchFlightListings(from: string, to: string, date: string): FlightListing[] {
      return this.flightListings.filter(f => {
          const matchFrom = from ? f.fromLocation.toLowerCase().includes(from.toLowerCase()) : true;
          const matchTo = to ? f.toLocation.toLowerCase().includes(to.toLowerCase()) : true;
          const matchDate = date ? f.date === date : true;
          return matchFrom && matchTo && matchDate;
      });
  }

  getAllListings(): FlightListing[] {
      return this.flightListings;
  }

  getFlightListingById(id: string): FlightListing | undefined {
      return this.flightListings.find(f => f.id === id);
  }

  confirmDirectBooking(listingId: string, userId: string, passengers: number): Booking | null {
      const listing = this.flightListings.find(f => f.id === listingId);
      if (!listing) return null;

      const totalPrice = listing.isCharter ? listing.pricePerSeat : (listing.pricePerSeat * passengers);

      const newBooking: Booking = {
          id: `DIR_${Date.now().toString().slice(-6)}`,
          flightListingId: listing.id,
          customerId: userId,
          operatorId: listing.operatorId,
          fromLocation: listing.fromLocation,
          toLocation: listing.toLocation,
          date: listing.date,
          time: listing.departureTime,
          passengers: passengers,
          totalAmount: totalPrice,
          status: BookingStatus.CONFIRMED,
          createdAt: new Date().toISOString(),
          
          flightType: listing.tripType === 'Round-Trip' ? 'Round-Trip' : 'One-Way',
          returnDate: listing.returnDate,
          returnTime: listing.returnDepartureTime,

          confirmedAircraft: listing.aircraftName,
          confirmedOperator: listing.operatorName,
          reminderSent: false
      };

      this.bookings.unshift(newBooking);
      return newBooking;
  }

  // --- PAYMENT & CONFIRMATION ---
  confirmApplicationPayment(appId: string): Booking | null {
      const app = this.applications.find(a => a.id === appId);
      const selectedOffer = this.offers.find(o => o.applicationId === appId && (o.status === OfferStatus.SELECTED || o.status === OfferStatus.ASSIGNED));

      if (!app || !selectedOffer) return null;

      app.status = ApplicationStatus.CONFIRMED;
      selectedOffer.status = OfferStatus.ASSIGNED;

      this.offers.forEach(offer => {
          if (offer.applicationId === appId && offer.id !== selectedOffer.id) {
              offer.status = OfferStatus.AUTO_DECLINED;
          }
      });

      const newBooking: Booking = {
          id: `BKG_${Date.now().toString().slice(-6)}`,
          applicationId: app.id,
          customerId: app.customerId,
          operatorId: selectedOffer.operatorId,
          fromLocation: app.fromLocation,
          toLocation: app.toLocation,
          date: app.date,
          time: selectedOffer.departureTime,
          
          flightType: app.tripType === 'Round-Trip' ? 'Round-Trip' : 'One-Way',
          returnDate: app.returnDate,
          returnTime: app.returnTime,

          passengers: app.passengers,
          totalAmount: selectedOffer.finalPrice,
          status: BookingStatus.CONFIRMED,
          createdAt: new Date().toISOString(),
          confirmedAircraft: selectedOffer.aircraftName,
          confirmedOperator: selectedOffer.operatorName,
          reminderSent: false
      };

      this.bookings.unshift(newBooking);
      return newBooking;
  }

  // --- CANCELLATION & REFUND ---
  calculateRefundAmount(bookingId: string): { amount: number, percentage: number, message: string, timeToDeparture: string } {
      const booking = this.bookings.find(b => b.id === bookingId);
      if (!booking) return { amount: 0, percentage: 0, message: "Booking not found", timeToDeparture: "" };

      const now = new Date();
      const flightDateTimeStr = `${booking.date}T${booking.time || '00:00'}`;
      const flightDate = new Date(flightDateTimeStr);
      
      const diffInMs = flightDate.getTime() - now.getTime();
      const diffInHours = diffInMs / (1000 * 60 * 60);

      const days = Math.floor(diffInHours / 24);
      const hours = Math.floor(diffInHours % 24);
      const mins = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
      const timeToDeparture = diffInHours > 0 ? `${days}d ${hours}h ${mins}m` : "Departed";

      let percentage = 0;
      let message = "";

      if (diffInHours < 0) {
           return { amount: 0, percentage: 0, message: "Flight has already departed.", timeToDeparture };
      }

      if (diffInHours > 168) {
          percentage = 90;
          message = "Cancellation > 7 days before departure.";
      } else if (diffInHours > 72) {
          percentage = 75;
          message = "Cancellation between 3-7 days before departure.";
      } else if (diffInHours > 24) {
          percentage = 50;
          message = "Cancellation between 24-72 hours before departure.";
      } else {
          percentage = 0;
          message = "Cancellation within 24 hours. No refund applicable.";
      }

      const amount = booking.totalAmount * (percentage / 100);
      return { amount, percentage, message, timeToDeparture };
  }

  requestCancellation(bookingId: string, reason: string): Booking | null {
      const booking = this.bookings.find(b => b.id === bookingId);
      if (!booking) return null;

      const refundDetails = this.calculateRefundAmount(bookingId);

      booking.status = BookingStatus.CANCEL_REQUESTED;
      booking.cancellationReason = reason;
      booking.cancellationTimestamp = new Date().toISOString();
      booking.refundAmount = refundDetails.amount;

      return booking;
  }

  getOperatorCancellationRequests(operatorId: string): Booking[] {
      return this.bookings.filter(b => b.operatorId === operatorId && b.status === BookingStatus.CANCEL_REQUESTED);
  }

  approveBookingCancellation(bookingId: string): Booking | null {
      const booking = this.bookings.find(b => b.id === bookingId);
      if (!booking) return null;

      booking.status = BookingStatus.CANCELLED;
      return booking;
  }

  getRefundRequests(): Booking[] {
      return this.bookings.filter(b => 
          b.status === BookingStatus.CANCEL_REQUESTED || 
          (b.status === BookingStatus.CANCELLED && !b.refundTransactionId && (b.refundAmount || 0) > 0)
      );
  }

  processRefund(bookingId: string, transactionId: string): Booking | null {
      const booking = this.bookings.find(b => b.id === bookingId);
      if (!booking) return null;

      booking.status = BookingStatus.REFUNDED;
      booking.refundTransactionId = transactionId;
      return booking;
  }

  updateBookingStatus(bookingId: string, status: BookingStatus): void {
      const booking = this.bookings.find(b => b.id === bookingId);
      if (booking) booking.status = status;
  }

  // --- SUPPORT TICKETS ---
  createSupportTicket(ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>): void {
      this.supportTickets.push({
          ...ticket,
          id: `TKT-${Date.now().toString().slice(-4)}`,
          status: 'OPEN',
          createdAt: new Date().toISOString()
      });
  }

  // --- REMINDERS ---
  sendFlightReminders(): string[] {
      const reminders: string[] = [];
      const now = new Date();
      const next24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

      this.bookings.forEach(booking => {
          if (booking.status === BookingStatus.CONFIRMED && !booking.reminderSent) {
              const flightDateTimeStr = `${booking.date}T${booking.time || '00:00'}`;
              const flightDate = new Date(flightDateTimeStr);

              if (flightDate > now && flightDate <= next24h) {
                  booking.reminderSent = true;
                  const user = this.users.find(u => u.id === booking.customerId);
                  if (user) {
                      reminders.push(`Flight Reminder sent to ${user.name} (${user.email}) for Trip ${booking.fromLocation} ➝ ${booking.toLocation}`);
                  }
              }
          }
      });
      return reminders;
  }
}

export const store = new StoreService();