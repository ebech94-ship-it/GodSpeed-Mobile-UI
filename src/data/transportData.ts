
// src/data/transportData.ts

// ============================================================
// GODSPEED MOBILITY - TRANSPORT DATA
// ============================================================
// This file is the temporary local transport catalog.
//
// Structure:
// Location → Route → Operator → Vehicle → Trip
//
// Later, this same structure can be loaded from Firebase/API
// without having to redesign the booking UI.
// ============================================================


// ============================================================
// ROUTES
// ============================================================
//
// A route connects two recognized mobility locations.
//
// Routes are domestic transport corridors. A country can have
// many cities and many routes without creating cross-border
// journeys.
//
// Example:
//
// Cameroon
//   Kumba → Yaoundé
//   Bamenda → Yaoundé
//
// Nigeria
//   Lagos → Abuja
//   Lagos → Ibadan
//
// The actual operator, departure time, date, vehicle, seats
// and fare belong to the TRIP.
// ============================================================

export type MobilityRoute = {
  id: string;
  countryCode: string;
  fromLocationId: string;
  toLocationId: string;
};

export const ROUTES: MobilityRoute[] = [

  // ==========================================================
  // CAMEROON
  // ==========================================================

  // South-West → Centre / Littoral
  {
    id: 'cm-kumba-yaounde',
    countryCode: 'CM',
    fromLocationId: 'kumba',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-buea-yaounde',
    countryCode: 'CM',
    fromLocationId: 'buea',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-limbe-yaounde',
    countryCode: 'CM',
    fromLocationId: 'limbe',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-kumba-douala',
    countryCode: 'CM',
    fromLocationId: 'kumba',
    toLocationId: 'douala',
  },
  {
    id: 'cm-buea-douala',
    countryCode: 'CM',
    fromLocationId: 'buea',
    toLocationId: 'douala',
  },
  {
    id: 'cm-limbe-douala',
    countryCode: 'CM',
    fromLocationId: 'limbe',
    toLocationId: 'douala',
  },

  // Littoral ↔ Centre
  {
    id: 'cm-douala-yaounde',
    countryCode: 'CM',
    fromLocationId: 'douala',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-yaounde-douala',
    countryCode: 'CM',
    fromLocationId: 'yaounde',
    toLocationId: 'douala',
  },

  // Littoral → West
  {
    id: 'cm-douala-bafoussam',
    countryCode: 'CM',
    fromLocationId: 'douala',
    toLocationId: 'bafoussam',
  },
  {
    id: 'cm-bafoussam-douala',
    countryCode: 'CM',
    fromLocationId: 'bafoussam',
    toLocationId: 'douala',
  },

  // North-West
  {
    id: 'cm-bamenda-yaounde',
    countryCode: 'CM',
    fromLocationId: 'bamenda',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-bamenda-douala',
    countryCode: 'CM',
    fromLocationId: 'bamenda',
    toLocationId: 'douala',
  },
  {
    id: 'cm-bamenda-bafoussam',
    countryCode: 'CM',
    fromLocationId: 'bamenda',
    toLocationId: 'bafoussam',
  },

  // West
  {
    id: 'cm-bafoussam-yaounde',
    countryCode: 'CM',
    fromLocationId: 'bafoussam',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-yaounde-bafoussam',
    countryCode: 'CM',
    fromLocationId: 'yaounde',
    toLocationId: 'bafoussam',
  },

  // South
  {
    id: 'cm-douala-kribi',
    countryCode: 'CM',
    fromLocationId: 'douala',
    toLocationId: 'kribi',
  },
  {
    id: 'cm-yaounde-kribi',
    countryCode: 'CM',
    fromLocationId: 'yaounde',
    toLocationId: 'kribi',
  },
  {
    id: 'cm-yaounde-ebolowa',
    countryCode: 'CM',
    fromLocationId: 'yaounde',
    toLocationId: 'ebolowa',
  },

  // North / Adamawa
  {
    id: 'cm-yaounde-ngaoundere',
    countryCode: 'CM',
    fromLocationId: 'yaounde',
    toLocationId: 'ngaoundere',
  },
  {
    id: 'cm-ngaoundere-yaounde',
    countryCode: 'CM',
    fromLocationId: 'ngaoundere',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-yaounde-garoua',
    countryCode: 'CM',
    fromLocationId: 'yaounde',
    toLocationId: 'garoua',
  },
  {
    id: 'cm-garoua-yaounde',
    countryCode: 'CM',
    fromLocationId: 'garoua',
    toLocationId: 'yaounde',
  },
  {
    id: 'cm-yaounde-maroua',
    countryCode: 'CM',
    fromLocationId: 'yaounde',
    toLocationId: 'maroua',
  },
  {
    id: 'cm-maroua-yaounde',
    countryCode: 'CM',
    fromLocationId: 'maroua',
    toLocationId: 'yaounde',
  },

  // ==========================================================
  // NIGERIA — DOMESTIC
  // ==========================================================

  {
    id: 'ng-lagos-abuja',
    countryCode: 'NG',
    fromLocationId: 'lagos',
    toLocationId: 'abuja',
  },
  {
    id: 'ng-abuja-lagos',
    countryCode: 'NG',
    fromLocationId: 'abuja',
    toLocationId: 'lagos',
  },
  {
    id: 'ng-lagos-ibadan',
    countryCode: 'NG',
    fromLocationId: 'lagos',
    toLocationId: 'ibadan',
  },
  {
    id: 'ng-ibadan-lagos',
    countryCode: 'NG',
    fromLocationId: 'ibadan',
    toLocationId: 'lagos',
  },
  {
    id: 'ng-lagos-benin-city',
    countryCode: 'NG',
    fromLocationId: 'lagos',
    toLocationId: 'benin-city',
  },
  {
    id: 'ng-benin-city-lagos',
    countryCode: 'NG',
    fromLocationId: 'benin-city',
    toLocationId: 'lagos',
  },
  {
    id: 'ng-lagos-port-harcourt',
    countryCode: 'NG',
    fromLocationId: 'lagos',
    toLocationId: 'port-harcourt',
  },
  {
    id: 'ng-port-harcourt-lagos',
    countryCode: 'NG',
    fromLocationId: 'port-harcourt',
    toLocationId: 'lagos',
  },
  {
    id: 'ng-abuja-kaduna',
    countryCode: 'NG',
    fromLocationId: 'abuja',
    toLocationId: 'kaduna',
  },
  {
    id: 'ng-kaduna-abuja',
    countryCode: 'NG',
    fromLocationId: 'kaduna',
    toLocationId: 'abuja',
  },
  {
    id: 'ng-abuja-kano',
    countryCode: 'NG',
    fromLocationId: 'abuja',
    toLocationId: 'kano',
  },
  {
    id: 'ng-kano-abuja',
    countryCode: 'NG',
    fromLocationId: 'kano',
    toLocationId: 'abuja',
  },
  {
    id: 'ng-enugu-abuja',
    countryCode: 'NG',
    fromLocationId: 'enugu',
    toLocationId: 'abuja',
  },
  {
    id: 'ng-abuja-enugu',
    countryCode: 'NG',
    fromLocationId: 'abuja',
    toLocationId: 'enugu',
  },
  {
    id: 'ng-owerri-port-harcourt',
    countryCode: 'NG',
    fromLocationId: 'owerri',
    toLocationId: 'port-harcourt',
  },
  {
    id: 'ng-port-harcourt-owerri',
    countryCode: 'NG',
    fromLocationId: 'port-harcourt',
    toLocationId: 'owerri',
  },

  // ==========================================================
  // GABON — DOMESTIC
  // ==========================================================

  {
    id: 'ga-libreville-port-gentil',
    countryCode: 'GA',
    fromLocationId: 'libreville',
    toLocationId: 'port-gentil',
  },
  {
    id: 'ga-port-gentil-libreville',
    countryCode: 'GA',
    fromLocationId: 'port-gentil',
    toLocationId: 'libreville',
  },
  {
    id: 'ga-libreville-franceville',
    countryCode: 'GA',
    fromLocationId: 'libreville',
    toLocationId: 'franceville',
  },
  {
    id: 'ga-franceville-libreville',
    countryCode: 'GA',
    fromLocationId: 'franceville',
    toLocationId: 'libreville',
  },
  {
    id: 'ga-libreville-oyem',
    countryCode: 'GA',
    fromLocationId: 'libreville',
    toLocationId: 'oyem',
  },
  {
    id: 'ga-oyem-libreville',
    countryCode: 'GA',
    fromLocationId: 'oyem',
    toLocationId: 'libreville',
  },

  // ==========================================================
  // EQUATORIAL GUINEA — DOMESTIC
  // ==========================================================

  {
    id: 'gq-malabo-bata',
    countryCode: 'GQ',
    fromLocationId: 'malabo',
    toLocationId: 'bata',
  },
  {
    id: 'gq-bata-malabo',
    countryCode: 'GQ',
    fromLocationId: 'bata',
    toLocationId: 'malabo',
  },
  {
    id: 'gq-bata-mongomo',
    countryCode: 'GQ',
    fromLocationId: 'bata',
    toLocationId: 'mongomo',
  },

  // ==========================================================
  // REPUBLIC OF THE CONGO — DOMESTIC
  // ==========================================================

  {
    id: 'cg-brazzaville-pointe-noire',
    countryCode: 'CG',
    fromLocationId: 'brazzaville',
    toLocationId: 'pointe-noire',
  },
  {
    id: 'cg-pointe-noire-brazzaville',
    countryCode: 'CG',
    fromLocationId: 'pointe-noire',
    toLocationId: 'brazzaville',
  },
  {
    id: 'cg-brazzaville-dolisie',
    countryCode: 'CG',
    fromLocationId: 'brazzaville',
    toLocationId: 'dolisie',
  },

  // ==========================================================
  // CENTRAL AFRICAN REPUBLIC — DOMESTIC
  // ==========================================================

  {
    id: 'cf-bangui-berberati',
    countryCode: 'CF',
    fromLocationId: 'bangui',
    toLocationId: 'berberati',
  },
  {
    id: 'cf-bangui-bouar',
    countryCode: 'CF',
    fromLocationId: 'bangui',
    toLocationId: 'bouar',
  },
  {
    id: 'cf-bangui-bambari',
    countryCode: 'CF',
    fromLocationId: 'bangui',
    toLocationId: 'bambari',
  },

  // ==========================================================
  // CHAD — DOMESTIC
  // ==========================================================

  {
    id: 'td-ndjamena-moundou',
    countryCode: 'TD',
    fromLocationId: 'ndjamena',
    toLocationId: 'moundou',
  },
  {
    id: 'td-moundou-ndjamena',
    countryCode: 'TD',
    fromLocationId: 'moundou',
    toLocationId: 'ndjamena',
  },
  {
    id: 'td-ndjamena-sarh',
    countryCode: 'TD',
    fromLocationId: 'ndjamena',
    toLocationId: 'sarh',
  },
];

export type Seat = {
  id: string;
  row: number;
  position: 'left' | 'right' | 'rear';
  column: number;
};

export type Vehicle = {
  id: string;
  operatorId: string;
  name: string;
  image: any;
  plateNumber?: string;
  vehicleType?: string;
  capacity: number;
  seatLayout: Seat[];
  amenities?: string[];
  active?: boolean;
};

export type Operator = {
  id: string;
  name: string;
  displayName: string;
  logo?: any;
  phone?: string;
  email?: string;
  address?: string;
  countryCode?: string;
  verificationStatus?: 'pending' | 'verified' | 'suspended';
  active?: boolean;
};

export type TransportTrip = {
  id: string;
  operatorId: string;
  operatorName?: string;

  vehicleId: string;
  vehicleName?: string;
  vehicleImage?: string;
  vehicleType?: string;
  plateNumber?: string;
  vehicleCapacity?: number;

  tripImage?: string;

  routeId?: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  currency?: string;
  date: string;
  occupiedSeats: string[];

  status?: 'scheduled' | 'boarding' | 'departed' | 'completed' | 'cancelled';
  bookingOpen?: boolean;
};

export type TransportBooking = {
  id: string;
  tripId: string;
  operatorId: string;
  passengerId: string;
  passengerName: string;
  passengerPhone: string;
  seatId: string;
  amount: number;
  currency?: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  bookingStatus: 'reserved' | 'confirmed' | 'cancelled' | 'completed';
  ticketNumber?: string;
  qrCode?: string;
  createdAt: string;
};
export type OperatorSettings = {
  operatorId: string;
  platformFee?: number;
  currency?: string;
  acceptedPaymentMethods?: string[];
  cancellationAllowed?: boolean;
  active?: boolean;
};
// ============================================================
// OPERATORS
// ============================================================

export const OPERATORS: Operator[] = [
  {
    id: 'godspeed-tech',
    name: 'GodSpeed Tech',
    displayName: 'GodSpeed Voyage',
    countryCode: 'CM',
    active: true,
    verificationStatus: 'verified',
  },
];
// ============================================================
// SEAT LAYOUT - GS TECH A
// ============================================================
//
// Physical structure:
//
//                  FRONT
//
//             DRIVER       A1 A2
//             A3 A4 A5     A6 A7
//             A8 A9 A10    A11 A12
//             ...
//
//             LEFT = 3 seats
//             AISLE
//             RIGHT = 2 seats
//
//             REAR = A68 A69 A70
//
// The doors are NOT seats and do NOT create gaps in the
// left-hand 3-seat column.
// ============================================================

const GS_TECH_A_SEATS: Seat[] = [
  // FRONT
  { id: 'S1', row: 0, position: 'right', column: 0 },
  { id: 'S2', row: 0, position: 'right', column: 1 },

  { id: 'S3', row: 1, position: 'left', column: 0 },
  { id: 'S4', row: 1, position: 'left', column: 1 },
  { id: 'S5', row: 1, position: 'left', column: 2 },

  { id: 'S6', row: 1, position: 'right', column: 0 },
  { id: 'S7', row: 1, position: 'right', column: 1 },

  { id: 'S8', row: 2, position: 'left', column: 0 },
  { id: 'S9', row: 2, position: 'left', column: 1 },
  { id: 'S10', row: 2, position: 'left', column: 2 },

  { id: 'S11', row: 2, position: 'right', column: 0 },
  { id: 'S12', row: 2, position: 'right', column: 1 },

  // MAIN CABIN
  { id: 'S13', row: 3, position: 'left', column: 0 },
  { id: 'S14', row: 3, position: 'left', column: 1 },
  { id: 'S15', row: 3, position: 'left', column: 2 },

  { id: 'S16', row: 3, position: 'right', column: 0 },
  { id: 'S17', row: 3, position: 'right', column: 1 },

  { id: 'S18', row: 4, position: 'left', column: 0 },
  { id: 'S19', row: 4, position: 'left', column: 1 },
  { id: 'S20', row: 4, position: 'left', column: 2 },

  { id: 'S21', row: 4, position: 'right', column: 0 },
  { id: 'S22', row: 4, position: 'right', column: 1 },

  { id: 'S23', row: 5, position: 'left', column: 0 },
  { id: 'S24', row: 5, position: 'left', column: 1 },
  { id: 'S25', row: 5, position: 'left', column: 2 },

  { id: 'S26', row: 5, position: 'right', column: 0 },
  { id: 'S27', row: 5, position: 'right', column: 1 },

  { id: 'S28', row: 6, position: 'left', column: 0 },
  { id: 'S29', row: 6, position: 'left', column: 1 },
  { id: 'S30', row: 6, position: 'left', column: 2 },

  { id: 'S31', row: 6, position: 'right', column: 0 },
  { id: 'S32', row: 6, position: 'right', column: 1 },

  { id: 'S33', row: 7, position: 'left', column: 0 },
  { id: 'S34', row: 7, position: 'left', column: 1 },
  { id: 'S35', row: 7, position: 'left', column: 2 },

  { id: 'S36', row: 7, position: 'right', column: 0 },
  { id: 'S37', row: 7, position: 'right', column: 1 },

  { id: 'S38', row: 8, position: 'left', column: 0 },
  { id: 'S39', row: 8, position: 'left', column: 1 },
  { id: 'S40', row: 8, position: 'left', column: 2 },

  { id: 'S41', row: 8, position: 'right', column: 0 },
  { id: 'S42', row: 8, position: 'right', column: 1 },

  { id: 'S43', row: 9, position: 'left', column: 0 },
  { id: 'S44', row: 9, position: 'left', column: 1 },
  { id: 'S45', row: 9, position: 'left', column: 2 },

  { id: 'S46', row: 9, position: 'right', column: 0 },
  { id: 'S47', row: 9, position: 'right', column: 1 },

  { id: 'S48', row: 10, position: 'left', column: 0 },
  { id: 'S49', row: 10, position: 'left', column: 1 },
  { id: 'S50', row: 10, position: 'left', column: 2 },

  { id: 'S51', row: 10, position: 'right', column: 0 },
  { id: 'S52', row: 10, position: 'right', column: 1 },

  { id: 'S53', row: 11, position: 'left', column: 0 },
  { id: 'S54', row: 11, position: 'left', column: 1 },
  { id: 'S55', row: 11, position: 'left', column: 2 },

  { id: 'S56', row: 11, position: 'right', column: 0 },
  { id: 'S57', row: 11, position: 'right', column: 1 },

  { id: 'S58', row: 12, position: 'left', column: 0 },
  { id: 'S59', row: 12, position: 'left', column: 1 },
  { id: 'S60', row: 12, position: 'left', column: 2 },

  { id: 'S61', row: 12, position: 'right', column: 0 },
  { id: 'S62', row: 12, position: 'right', column: 1 },

  { id: 'S63', row: 13, position: 'left', column: 0 },
  { id: 'S64', row: 13, position: 'left', column: 1 },
  { id: 'S65', row: 13, position: 'left', column: 2 },

  { id: 'S66', row: 13, position: 'right', column: 0 },
  { id: 'S67', row: 13, position: 'right', column: 1 },

  // REAR BENCH
  { id: 'S68', row: 14, position: 'rear', column: 0 },
  { id: 'S69', row: 14, position: 'rear', column: 1 },
  { id: 'S70', row: 14, position: 'rear', column: 2 },
];

// ============================================================
// VEHICLES
// ============================================================

export const VEHICLES: Vehicle[] = [
  {
    id: 'gs-tech-a',
    operatorId: 'godspeed-tech',
    name: 'GS TECH A',
    capacity: 70,
    image: require('../../assets/images/bus.png'),
    seatLayout: GS_TECH_A_SEATS,
  },
];

// ============================================================
// TRIPS
// ============================================================

export const TRIPS: TransportTrip[] = [
  {
    id: 'gst-001',
    operatorId: 'godspeed-tech',
    vehicleId: 'gs-tech-a',
    from: 'Kumba',
    to: 'Yaoundé',
    departure: '06:30',
    arrival: '13:00',
    duration: '6h 30m',
    price: 8000,
    date: '2026-09-18',
    occupiedSeats: ['S6', 'S11', 'S24', 'S37', 'S52'],
  },

  {
    id: 'gst-002',
    operatorId: 'godspeed-tech',
    vehicleId: 'gs-tech-a',
    from: 'Kumba',
    to: 'Yaoundé',
    departure: '09:00',
    arrival: '15:30',
    duration: '6h 30m',
    price: 8000,
    date: '2026-09-18',
  occupiedSeats: ['S3', 'S15', 'S28', 'S41'],
  },

  {
    id: 'gst-003',
    operatorId: 'godspeed-tech',
    vehicleId: 'gs-tech-a',
    from: 'Kumba',
    to: 'Yaoundé',
    departure: '13:30',
    arrival: '20:00',
    duration: '6h 30m',
    price: 8500,
    date: '2026-09-18',
  occupiedSeats: ['S2', 'S10', 'S31', 'S55', 'S69'],
  },
];

// ============================================================
// HELPERS
// ============================================================

export function getOperator(operatorId: string) {
  return OPERATORS.find((operator) => operator.id === operatorId);
}

export function getVehicle(vehicleId: string) {
  return VEHICLES.find((vehicle) => vehicle.id === vehicleId);
}

export function getTrip(tripId: string) {
  return TRIPS.find((trip) => trip.id === tripId);
}
