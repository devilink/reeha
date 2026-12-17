import { Product } from "@/types";

// Sample products shown only in development when Supabase keys are missing,
// so frontend work on the shop and product pages doesn't need real credentials.
export const useMockData =
    process.env.NODE_ENV === "development" && !process.env.NEXT_PUBLIC_SUPABASE_URL;

const images = [
    "/Assets/coll1.jpeg",
    "/Assets/coll2.jpg",
    "/Assets/coll3.png",
    "/Assets/coll4.png",
    "/Assets/coll5.jpeg",
    "/Assets/coll6.jpeg",
];

// The three real statuses (see update_statuses_v3.mjs): AVAILABLE, SOLD, SOLD (REMAKE)
const statuses = ["Available", "Unavailable", "Sold Out. We can recreate it.", "Available", "Unavailable", "Available"];

export const mockProducts: Product[] = Array.from({ length: 12 }, (_, i) => ({
    id: `mock-${i + 1}`,
    name: `Label Reeha ${i + 1}`,
    description: "Elegant handcrafted jewelry for every occasion. (Sample product for local development.)",
    price: 500 + (i % 6) * 150,
    imageUrl: images[i % images.length],
    category: i % 2 === 0 ? "Necklace" : "Earrings",
    createdAt: new Date(2026, 0, i + 1).toISOString(),
    stock: 10,
    instaUrl: "https://www.instagram.com/",
    fbUrl: "https://www.facebook.com/",
    status: statuses[i % statuses.length],
}));
