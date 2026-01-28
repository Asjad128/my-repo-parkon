export interface ParkingSpot {
  id: string;
  name: string;
  address: string;
  distance: number;
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  available: number;
  total: number;
  hasCCTV: boolean;
  hasGuard: boolean;
  hasLighting: boolean;
  hasEV: boolean;
  latitude: number;
  longitude: number;
  images: string[];
  rules: string[];
  openTime: string;
  closeTime: string;
}

export interface Booking {
  id: string;
  spotId: string;
  spotName: string;
  spotAddress: string;
  vehicleNumber: string;
  vehicleType: "2W" | "4W" | "EV";
  startTime: Date;
  endTime: Date;
  totalAmount: number;
  status: "active" | "completed" | "cancelled";
  qrCode: string;
  entryTime?: Date;
  exitTime?: Date;
}

export interface ProviderStats {
  totalSlots: number;
  occupiedSlots: number;
  todayBookings: number;
  todayEarnings: number;
  weeklyEarnings: number;
  monthlyEarnings: number;
}

export interface LiveBooking {
  id: string;
  vehicleNumber: string;
  vehicleType: "2W" | "4W" | "EV";
  entryTime: Date;
  duration: number;
  status: "in_progress" | "completed";
  qrScanned: boolean;
  amount: number;
}

export const mockParkingSpots: ParkingSpot[] = [
  {
    id: "1",
    name: "Metro Mall Parking",
    address: "123 MG Road, Bangalore",
    distance: 0.5,
    pricePerHour: 40,
    rating: 4.5,
    reviewCount: 234,
    available: 45,
    total: 120,
    hasCCTV: true,
    hasGuard: true,
    hasLighting: true,
    hasEV: true,
    latitude: 12.9716,
    longitude: 77.5946,
    images: [],
    rules: ["No overnight parking", "Max 8 hours", "Valid ID required"],
    openTime: "06:00",
    closeTime: "23:00",
  },
  {
    id: "2",
    name: "City Center Basement",
    address: "45 Brigade Road, Bangalore",
    distance: 1.2,
    pricePerHour: 50,
    rating: 4.8,
    reviewCount: 567,
    available: 12,
    total: 80,
    hasCCTV: true,
    hasGuard: true,
    hasLighting: true,
    hasEV: false,
    latitude: 12.9750,
    longitude: 77.6010,
    images: [],
    rules: ["2-wheeler separate area", "No honking zone"],
    openTime: "00:00",
    closeTime: "23:59",
  },
  {
    id: "3",
    name: "Tech Park Plaza",
    address: "Electronic City, Bangalore",
    distance: 2.8,
    pricePerHour: 30,
    rating: 4.2,
    reviewCount: 189,
    available: 78,
    total: 200,
    hasCCTV: true,
    hasGuard: false,
    hasLighting: true,
    hasEV: true,
    latitude: 12.8456,
    longitude: 77.6603,
    images: [],
    rules: ["Company ID required on weekdays", "Visitor pass available"],
    openTime: "06:00",
    closeTime: "22:00",
  },
  {
    id: "4",
    name: "Airport Road Parking",
    address: "Old Airport Road, Bangalore",
    distance: 3.5,
    pricePerHour: 35,
    rating: 4.0,
    reviewCount: 98,
    available: 30,
    total: 60,
    hasCCTV: true,
    hasGuard: true,
    hasLighting: true,
    hasEV: false,
    latitude: 12.9600,
    longitude: 77.6500,
    images: [],
    rules: ["Monthly pass available", "Free first 30 minutes"],
    openTime: "05:00",
    closeTime: "00:00",
  },
  {
    id: "5",
    name: "Indiranagar Multi-Level",
    address: "100 Feet Road, Indiranagar",
    distance: 4.1,
    pricePerHour: 60,
    rating: 4.7,
    reviewCount: 412,
    available: 5,
    total: 150,
    hasCCTV: true,
    hasGuard: true,
    hasLighting: true,
    hasEV: true,
    latitude: 12.9784,
    longitude: 77.6408,
    images: [],
    rules: ["Valet available", "Premium spots extra charge"],
    openTime: "00:00",
    closeTime: "23:59",
  },
];

export const mockBookings: Booking[] = [
  {
    id: "b1",
    spotId: "1",
    spotName: "Metro Mall Parking",
    spotAddress: "123 MG Road, Bangalore",
    vehicleNumber: "KA-01-AB-1234",
    vehicleType: "4W",
    startTime: new Date(Date.now() - 3600000),
    endTime: new Date(Date.now() + 7200000),
    totalAmount: 120,
    status: "active",
    qrCode: "PARK-2024-001",
    entryTime: new Date(Date.now() - 3600000),
  },
  {
    id: "b2",
    spotId: "2",
    spotName: "City Center Basement",
    spotAddress: "45 Brigade Road, Bangalore",
    vehicleNumber: "KA-01-AB-1234",
    vehicleType: "4W",
    startTime: new Date(Date.now() - 86400000 * 2),
    endTime: new Date(Date.now() - 86400000 * 2 + 10800000),
    totalAmount: 150,
    status: "completed",
    qrCode: "PARK-2024-002",
    entryTime: new Date(Date.now() - 86400000 * 2),
    exitTime: new Date(Date.now() - 86400000 * 2 + 10800000),
  },
];

export const mockProviderStats: ProviderStats = {
  totalSlots: 120,
  occupiedSlots: 75,
  todayBookings: 42,
  todayEarnings: 12500,
  weeklyEarnings: 78000,
  monthlyEarnings: 285000,
};

export const mockLiveBookings: LiveBooking[] = [
  {
    id: "lb1",
    vehicleNumber: "KA-01-MH-5678",
    vehicleType: "4W",
    entryTime: new Date(Date.now() - 7200000),
    duration: 2,
    status: "in_progress",
    qrScanned: true,
    amount: 80,
  },
  {
    id: "lb2",
    vehicleNumber: "KA-05-CD-9012",
    vehicleType: "2W",
    entryTime: new Date(Date.now() - 3600000),
    duration: 1,
    status: "in_progress",
    qrScanned: true,
    amount: 20,
  },
  {
    id: "lb3",
    vehicleNumber: "KA-02-EV-3456",
    vehicleType: "EV",
    entryTime: new Date(Date.now() - 5400000),
    duration: 1.5,
    status: "in_progress",
    qrScanned: true,
    amount: 75,
  },
];

export const mockEarningsData = {
  daily: [
    { date: "Mon", amount: 8500 },
    { date: "Tue", amount: 9200 },
    { date: "Wed", amount: 7800 },
    { date: "Thu", amount: 10500 },
    { date: "Fri", amount: 12000 },
    { date: "Sat", amount: 15000 },
    { date: "Sun", amount: 14500 },
  ],
  payouts: [
    { id: "p1", date: new Date(Date.now() - 86400000 * 7), amount: 75000, status: "completed" },
    { id: "p2", date: new Date(Date.now() - 86400000 * 14), amount: 68000, status: "completed" },
    { id: "p3", date: new Date(Date.now() - 86400000 * 21), amount: 72000, status: "completed" },
  ],
};
