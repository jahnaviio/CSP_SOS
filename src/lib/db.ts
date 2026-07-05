import mongoose from "mongoose";
import fs from "fs";
import path from "path";

// Define the directory and path for the local JSON database fallback
const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

// Define TypeScript interfaces for our data structures
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface BaseRecord {
  _id?: string;
  coordinates: Coordinates;
  timestamp: string;
  category: string;
  message: string;
  severity: "low" | "medium" | "high" | "critical";
  [key: string]: any;
}

// Initial mock data to seed the database
const INITIAL_NEARBY_SERVICES = [
  {
    id: "hosp-1",
    name: "Nexora City Hospital (24/7)",
    category: "hospital",
    coordinates: { lat: 17.3920, lng: 78.4890 },
    distance: 0.8, // in km (approx from center 17.3850, 78.4867)
    phone: "+91 40 2345 6789",
    status: "Open 24/7",
    isOpen: true,
    address: "Koti, Hyderabad",
    features: ["Trauma Center", "Blood Bank", "ICU"]
  },
  {
    id: "hosp-2",
    name: "Apollo Emergency Clinic",
    category: "hospital",
    coordinates: { lat: 17.3750, lng: 78.4650 },
    distance: 2.5,
    phone: "+91 40 9876 5432",
    status: "Open 24/7",
    isOpen: true,
    address: "Nampally, Hyderabad",
    features: ["Emergency Ward", "Pharmacy"]
  },
  {
    id: "police-1",
    name: "Charminar Police Station",
    category: "police",
    coordinates: { lat: 17.3616, lng: 78.4747 },
    distance: 2.8,
    phone: "+91 40 2785 2431",
    status: "Open 24/7",
    isOpen: true,
    address: "Charminar, Hyderabad",
    features: ["Night Patrol", "Women Safety Desk"]
  },
  {
    id: "police-2",
    name: "Central Security Hub",
    category: "police",
    coordinates: { lat: 17.4020, lng: 78.4980 },
    distance: 2.2,
    phone: "+91 40 2785 2444",
    status: "Open 24/7",
    isOpen: true,
    address: "Himayatnagar, Hyderabad",
    features: ["Rapid Response Team", "Harassment Desk"]
  },
  {
    id: "fuel-1",
    name: "HP AutoAid & Fuel Bunk",
    category: "fuel",
    coordinates: { lat: 17.3810, lng: 78.4990 },
    distance: 1.4,
    phone: "+91 98480 22338",
    status: "Open 24/7",
    isOpen: true,
    address: "Chaderghat, Hyderabad",
    features: ["Petrol", "Diesel", "EV Charging", "Tyre Inflation"]
  },
  {
    id: "fuel-2",
    name: "Indian Oil Mechanic Hub",
    category: "fuel",
    coordinates: { lat: 17.4110, lng: 78.4720 },
    distance: 3.2,
    phone: "+91 99081 44550",
    status: "Open 24/7 (Mechanic on-call)",
    isOpen: true,
    address: "Khairatabad, Hyderabad",
    features: ["Petrol", "Breakdown Towing", "Mechanic Garage"]
  },
  {
    id: "pharm-1",
    name: "Apollo Pharmacy 24/7",
    category: "pharmacy",
    coordinates: { lat: 17.3880, lng: 78.4810 },
    distance: 0.7,
    phone: "+91 40 1122 3344",
    status: "Open 24/7",
    isOpen: true,
    address: "Abids, Hyderabad",
    features: ["All Medications", "Delivery Fallback"]
  },
  {
    id: "atm-1",
    name: "SBI 24/7 Secure ATM",
    category: "atm",
    coordinates: { lat: 17.3860, lng: 78.4855 },
    distance: 0.2,
    phone: "1800 11 2211",
    status: "Active",
    isOpen: true,
    address: "Main Road, Abids",
    features: ["Cash Withdrawal", "CCTV Secured"]
  },
  {
    id: "shop-1",
    name: "Nexora 24/7 Safe Shop",
    category: "shop",
    coordinates: { lat: 17.3830, lng: 78.4880 },
    distance: 0.3,
    phone: "+91 90001 02030",
    status: "Open 24/7",
    isOpen: true,
    address: "Station Road, Hyderabad",
    features: ["Food", "Water", "Power Charging", "SOS Call Safe Zone"]
  }
];

const INITIAL_ALERTS = [
  {
    id: "alert-1",
    title: "Heavy Rainfall Warning",
    message: "Indian Meteorological Dept warning: Very heavy rain expected in Hyderabad over the next 6 hours. Avoid low-lying underpasses.",
    category: "weather",
    severity: "high",
    coordinates: { lat: 17.3850, lng: 78.4867 },
    timestamp: new Date().toISOString(),
    isGlobal: true
  },
  {
    id: "alert-2",
    title: "Unsafe Route Alert - Night Security",
    message: "Reported harassment / safety incident near Outer Ring Road exit 12. Security patrols increased.",
    category: "safety",
    severity: "medium",
    coordinates: { lat: 17.3500, lng: 78.5200 },
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    isGlobal: false
  },
  {
    id: "alert-3",
    title: "Road Blocked: Maintenance",
    message: "CivicLink report verified: Severe road damage under repair on Nampally Station Road. Detour suggested.",
    category: "navigation",
    severity: "low",
    coordinates: { lat: 17.3890, lng: 78.4680 },
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    isGlobal: false
  }
];

// Initialize the local JSON DB file if it does not exist
function initLocalDb() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const defaultData = {
      sos_alerts: [],
      vehicle_help: [],
      civic_reports: [],
      user_locations: [],
      nearby_services: INITIAL_NEARBY_SERVICES,
      alerts: INITIAL_ALERTS
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), "utf8");
    console.log("Initialized local JSON database fallback at:", DB_FILE);
  }
}

// Read data from the local JSON DB
function readLocalDb(): any {
  initLocalDb();
  try {
    const fileContent = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(fileContent);
  } catch (error) {
    console.error("Error reading local DB:", error);
    return {
      sos_alerts: [],
      vehicle_help: [],
      civic_reports: [],
      user_locations: [],
      nearby_services: INITIAL_NEARBY_SERVICES,
      alerts: INITIAL_ALERTS
    };
  }
}

// Write data to the local JSON DB
function writeLocalDb(data: any) {
  initLocalDb();
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing local DB:", error);
  }
}

// MongoDB Connection helper
let isMongoConnected = false;

export async function connectDB() {
  if (isMongoConnected) return true;

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.log("No MONGODB_URI environment variable detected. Running in Local Database mode.");
    initLocalDb();
    return false;
  }

  try {
    await mongoose.connect(mongoUri);
    isMongoConnected = true;
    console.log("Successfully connected to MongoDB");
    return true;
  } catch (error) {
    console.error("Failed to connect to MongoDB, falling back to Local Database mode. Error:", error);
    initLocalDb();
    return false;
  }
}

// Mongoose Schemas (only used if MongoDB is active)
const sosAlertSchema = new mongoose.Schema({
  coordinates: { lat: Number, lng: Number },
  timestamp: { type: String, default: () => new Date().toISOString() },
  category: String,
  message: String,
  severity: String,
  phoneFallback: String,
  status: { type: String, default: "active" }
});

const vehicleHelpSchema = new mongoose.Schema({
  coordinates: { lat: Number, lng: Number },
  timestamp: { type: String, default: () => new Date().toISOString() },
  category: String,
  message: String,
  severity: String,
  phone: String,
  eta: String,
  distanceText: String,
  status: { type: String, default: "requested" }
});

const civicReportSchema = new mongoose.Schema({
  coordinates: { lat: Number, lng: Number },
  timestamp: { type: String, default: () => new Date().toISOString() },
  category: String,
  description: String,
  imageUrl: String,
  status: { type: String, default: "submitted" },
  emailFallback: String,
  complaintFormat: String
});

const userLocationSchema = new mongoose.Schema({
  coordinates: { lat: Number, lng: Number },
  timestamp: { type: String, default: () => new Date().toISOString() },
  userId: String,
  isActive: { type: Boolean, default: true }
});

const nearbyServiceSchema = new mongoose.Schema({
  name: String,
  category: String,
  coordinates: { lat: Number, lng: Number },
  phone: String,
  status: String,
  isOpen: Boolean,
  address: String,
  features: [String]
});

const alertSchema = new mongoose.Schema({
  title: String,
  message: String,
  category: String,
  severity: String,
  coordinates: { lat: Number, lng: Number },
  timestamp: { type: String, default: () => new Date().toISOString() },
  isGlobal: Boolean
});

// Setup models conditionally
let SosAlertModel: any;
let VehicleHelpModel: any;
let CivicReportModel: any;
let UserLocationModel: any;
let NearbyServiceModel: any;
let AlertModel: any;

try {
  SosAlertModel = mongoose.models.SosAlert || mongoose.model("SosAlert", sosAlertSchema);
  VehicleHelpModel = mongoose.models.VehicleHelp || mongoose.model("VehicleHelp", vehicleHelpSchema);
  CivicReportModel = mongoose.models.CivicReport || mongoose.model("CivicReport", civicReportSchema);
  UserLocationModel = mongoose.models.UserLocation || mongoose.model("UserLocation", userLocationSchema);
  NearbyServiceModel = mongoose.models.NearbyService || mongoose.model("NearbyService", nearbyServiceSchema);
  AlertModel = mongoose.models.Alert || mongoose.model("Alert", alertSchema);
} catch (e) {
  // Silent catch for NextJS compile hot reload
}

// Unified Helper function to save records
export async function saveRecord(collection: string, record: any): Promise<any> {
  const hasMongo = await connectDB();
  const timestamp = new Date().toISOString();
  const fullRecord = { ...record, timestamp };

  if (hasMongo) {
    try {
      let model;
      if (collection === "sos_alerts") model = SosAlertModel;
      else if (collection === "vehicle_help") model = VehicleHelpModel;
      else if (collection === "civic_reports") model = CivicReportModel;
      else if (collection === "user_locations") model = UserLocationModel;
      else if (collection === "nearby_services") model = NearbyServiceModel;
      else if (collection === "alerts") model = AlertModel;

      if (model) {
        const saved = await model.create(fullRecord);
        return saved.toObject();
      }
    } catch (err) {
      console.error(`MongoDB write error for ${collection}, using local fallback.`, err);
    }
  }

  // Fallback to local DB
  const dbData = readLocalDb();
  if (!dbData[collection]) {
    dbData[collection] = [];
  }
  const localId = Math.random().toString(36).substring(2, 11);
  const localRecord = { id: localId, _id: localId, ...fullRecord };
  dbData[collection].push(localRecord);
  writeLocalDb(dbData);
  return localRecord;
}

// Unified Helper to get records
export async function getRecords(collection: string, query: any = {}): Promise<any[]> {
  const hasMongo = await connectDB();
  
  if (hasMongo) {
    try {
      let model;
      if (collection === "sos_alerts") model = SosAlertModel;
      else if (collection === "vehicle_help") model = VehicleHelpModel;
      else if (collection === "civic_reports") model = CivicReportModel;
      else if (collection === "user_locations") model = UserLocationModel;
      else if (collection === "nearby_services") model = NearbyServiceModel;
      else if (collection === "alerts") model = AlertModel;

      if (model) {
        return await model.find(query).lean();
      }
    } catch (err) {
      console.error(`MongoDB read error for ${collection}, using local fallback.`, err);
    }
  }

  // Fallback to local DB
  const dbData = readLocalDb();
  let list = dbData[collection] || [];
  
  // Simple filtering
  if (Object.keys(query).length > 0) {
    list = list.filter((item: any) => {
      for (const key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });
  }
  return list;
}

// Haversine distance calculator
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return Number(d.toFixed(2));
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

// Retrieve nearby services dynamically sorted by distance
export async function getNearbyServicesSorted(
  lat: number,
  lng: number,
  category?: string
): Promise<any[]> {
  const services = await getRecords("nearby_services");
  
  const mapped = services
    .map(service => {
      const distance = calculateDistance(lat, lng, service.coordinates.lat, service.coordinates.lng);
      return { ...service, distance };
    });

  const filtered = category && category !== "all"
    ? mapped.filter(service => service.category === category)
    : mapped;

  return filtered.sort((a, b) => a.distance - b.distance);
}
