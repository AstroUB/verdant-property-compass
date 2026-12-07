import hero from "@/assets/hero.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";
import p4 from "@/assets/p4.jpg.asset.json";

export const images = { hero: hero.url, p1: p1.url, p2: p2.url, p3: p3.url, p4: p4.url };

export type PropertyType = "Apartment" | "PG" | "Villa" | "Building";

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  city: string;
  locality: string;
  price: number;
  priceUnit: "month" | "bed" | "total";
  listing: "rent" | "sale";
  beds: number;
  baths: number;
  area: number;
  units: number;
  available: number;
  featured: boolean;
  views: number;
  publishedAt: string;
  cover: string;
  gallery: string[];
  summary: string;
  amenities: string[];
  rules: string[];
}

const all = [images.p1, images.p2, images.p3, images.p4, images.hero];

export const properties: Property[] = [
  { id: "verdant-heights", name: "Verdant Heights", type: "Building", city: "Bengaluru", locality: "Indiranagar", price: 42000, priceUnit: "month", listing: "rent", beds: 3, baths: 2, area: 1450, units: 64, available: 6, featured: true, views: 2841, publishedAt: "2026-10-12", cover: images.hero, gallery: all, summary: "A 22-storey residential tower with garden balconies on every floor, a rooftop gym and a 24×7 managed front desk. Ten minutes from the metro.", amenities: ["Rooftop gym", "Garden balconies", "Power backup", "24×7 security", "Covered parking", "Clubhouse"], rules: ["No smoking in common areas", "Pets allowed with deposit", "11-month lease minimum"] },
  { id: "oakroom-residences", name: "Oakroom Residences", type: "Apartment", city: "Pune", locality: "Koregaon Park", price: 36000, priceUnit: "month", listing: "rent", beds: 2, baths: 2, area: 1120, units: 28, available: 3, featured: true, views: 1920, publishedAt: "2026-09-02", cover: images.p1, gallery: [images.p1, images.p4, images.hero, images.p3], summary: "Light-filled two-bedroom homes with oak floors, a quiet courtyard and fully fitted kitchens. Ready to move in.", amenities: ["Fitted kitchen", "Courtyard", "Lift", "Visitor parking", "Intercom"], rules: ["Family & working professionals", "No loud music after 10 PM"] },
  { id: "sage-commons", name: "Sage Commons PG", type: "PG", city: "Bengaluru", locality: "HSR Layout", price: 14500, priceUnit: "bed", listing: "rent", beds: 1, baths: 1, area: 220, units: 120, available: 18, featured: true, views: 3402, publishedAt: "2026-11-01", cover: images.p2, gallery: [images.p2, images.p4, images.p1], summary: "Co-living with meals, housekeeping and Wi-Fi included. Single and twin-share rooms around a tree-lined courtyard.", amenities: ["3 meals daily", "Housekeeping", "High-speed Wi-Fi", "Laundry", "Study hall", "Gym"], rules: ["Gate closes at 11:30 PM", "Visitors till 8 PM", "3-month minimum stay"] },
  { id: "olive-court-villa", name: "Olive Court Villa", type: "Villa", city: "Goa", locality: "Assagao", price: 185000, priceUnit: "month", listing: "rent", beds: 4, baths: 5, area: 4200, units: 1, available: 1, featured: false, views: 987, publishedAt: "2026-08-20", cover: images.p3, gallery: [images.p3, images.p1, images.hero], summary: "A private four-bedroom villa with a lap pool, olive garden and staff quarters. Furnished, with a caretaker on site.", amenities: ["Private pool", "Garden", "Caretaker", "Staff quarters", "Solar power"], rules: ["Long-term lease only", "Events need prior approval"] },
  { id: "skyline-terrace", name: "Skyline Terrace", type: "Apartment", city: "Mumbai", locality: "Powai", price: 58000, priceUnit: "month", listing: "rent", beds: 2, baths: 2, area: 980, units: 40, available: 2, featured: false, views: 2210, publishedAt: "2026-07-15", cover: images.p4, gallery: [images.p4, images.p1, images.p2], summary: "Lake-facing apartments with a rooftop lounge, co-working floor and gym. Walk to the tech park.", amenities: ["Rooftop lounge", "Co-working", "Gym", "Lake view", "EV charging"], rules: ["Corporate leases welcome", "No commercial use"] },
  { id: "meadow-house", name: "Meadow House PG", type: "PG", city: "Hyderabad", locality: "Gachibowli", price: 12000, priceUnit: "bed", listing: "rent", beds: 1, baths: 1, area: 180, units: 80, available: 11, featured: false, views: 1450, publishedAt: "2026-10-28", cover: images.p2, gallery: [images.p2, images.p1], summary: "Women-only co-living close to the financial district with meals, biometric entry and a quiet library.", amenities: ["Meals", "Biometric entry", "Library", "Wi-Fi", "AC rooms"], rules: ["Women only", "Gate closes at 10:30 PM"] },
  { id: "linden-row", name: "Linden Row Homes", type: "Apartment", city: "Bengaluru", locality: "Whitefield", price: 14500000, priceUnit: "total", listing: "sale", beds: 3, baths: 3, area: 1680, units: 12, available: 4, featured: true, views: 1780, publishedAt: "2026-11-18", cover: images.p1, gallery: [images.p1, images.hero, images.p4], summary: "Ready-to-move three-bedroom homes in a gated community with a clubhouse, jogging track and landscaped gardens.", amenities: ["Clubhouse", "Jogging track", "Gated security", "Covered parking", "Kids' play area"], rules: ["Clear title, RERA registered", "Home loans from leading banks"] },
  { id: "palm-grove-villa", name: "Palm Grove Villa", type: "Villa", city: "Goa", locality: "Siolim", price: 42000000, priceUnit: "total", listing: "sale", beds: 4, baths: 4, area: 3900, units: 1, available: 1, featured: false, views: 1102, publishedAt: "2026-10-05", cover: images.p3, gallery: [images.p3, images.p1], summary: "A freehold four-bedroom villa with a private pool and mature palm garden, minutes from the river.", amenities: ["Private pool", "Garden", "Solar power", "Staff room"], rules: ["Freehold", "Furnished option available"] },
];

export const getProperty = (id: string) => properties.find((p) => p.id === id);

export const formatPrice = (p: Property) =>
  p.listing === "sale"
    ? `₹${(p.price / 10000000).toFixed(2)} Cr`
    : `₹${p.price.toLocaleString("en-IN")}/${p.priceUnit === "bed" ? "bed" : "mo"}`;

export const faqs = [
  { q: "How do I book a viewing?", a: "Open any listing and choose Enquire. Our team calls you within one working day to set up a visit that suits you." },
  { q: "Is there a brokerage fee?", a: "No. All listings are managed directly by the property owners and their managers, so you pay no brokerage." },
  { q: "How do I pay rent and bills after moving in?", a: "Every tenant gets a personal portal to pay rent, electricity and water bills, and to see the full payment history." },
  { q: "How are maintenance issues handled?", a: "Raise an issue from your tenant portal. The property manager is notified instantly and you can track its status until it is closed." },
  { q: "Can I book shared amenities like the gym or hall?", a: "Yes. Where a property offers them, tenants can reserve halls, gyms and other common areas from the portal calendar." },
  { q: "What documents do I need?", a: "A government ID, proof of employment or study, and a recent photograph. You can upload them securely once your application starts." },
];
