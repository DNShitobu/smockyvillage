export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  variants: string[];
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Signature Logo Tee",
    price: 35.00,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=750&fit=crop",
    category: "T-Shirts",
    variants: ["S", "M", "L", "XL", "2XL"],
    featured: true,
    bestSeller: true,
  },
  {
    id: "2",
    name: "Oversized Hoodie",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=750&fit=crop",
    category: "Hoodies",
    variants: ["S", "M", "L", "XL", "2XL"],
    featured: true,
    newArrival: true,
  },
  {
    id: "3",
    name: "Classic Dad Cap",
    price: 25.00,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=600&fit=crop",
    category: "Accessories",
    variants: ["One Size"],
    featured: true,
    bestSeller: true,
  },
  {
    id: "4",
    name: "Vintage Wash Sweatshirt",
    price: 55.00,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=750&fit=crop",
    category: "Sweatshirts",
    variants: ["S", "M", "L", "XL", "2XL"],
    newArrival: true,
  },
  {
    id: "5",
    name: "Limited Edition Poster",
    price: 20.00,
    image: "https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?w=600&h=800&fit=crop",
    category: "Collectibles",
    variants: ["Small", "Large"],
    newArrival: true,
  },
  {
    id: "6",
    name: "Performance Shorts",
    price: 40.00,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=600&fit=crop",
    category: "Shorts",
    variants: ["S", "M", "L", "XL"],
    featured: true,
    bestSeller: true,
  },
  {
    id: "7",
    name: "Tie-Dye Pullover",
    price: 70.00,
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop",
    category: "Hoodies",
    variants: ["S", "M", "L", "XL", "2XL"],
    newArrival: true,
  },
  {
    id: "8",
    name: "Bucket Hat",
    price: 22.00,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&h=600&fit=crop",
    category: "Accessories",
    variants: ["One Size"],
    featured: true,
  },
  {
    id: "9",
    name: "Sticker Pack",
    price: 8.00,
    image: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=600&h=600&fit=crop",
    category: "Collectibles",
    variants: ["Standard"],
    bestSeller: true,
  },
  {
    id: "10",
    name: "Denim Jacket",
    price: 89.00,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=750&fit=crop",
    category: "Outerwear",
    variants: ["S", "M", "L", "XL"],
    featured: true,
    newArrival: true,
  },
  {
    id: "11",
    name: "Crew Socks 3-Pack",
    price: 18.00,
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&h=400&fit=crop",
    category: "Accessories",
    variants: ["One Size"],
    bestSeller: true,
  },
  {
    id: "12",
    name: "Tote Bag",
    price: 28.00,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=600&fit=crop",
    category: "Accessories",
    variants: ["Standard"],
    newArrival: true,
  },
];

export const heroSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=1600&h=900&fit=crop",
    title: "NEW COLLECTION",
    subtitle: "Summer 2024",
    cta: "Shop Now",
    color: "#FFE100",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1600&h=900&fit=crop",
    title: "EXCLUSIVE DROPS",
    subtitle: "Limited Edition",
    cta: "Get Yours",
    color: "#00BCE7",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1600&h=900&fit=crop",
    title: "BEST SELLERS",
    subtitle: "Fan Favorites",
    cta: "Browse",
    color: "#E74683",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1600&h=900&fit=crop",
    title: "HOODIE SEASON",
    subtitle: "Cozy Vibes",
    cta: "Explore",
    color: "#75D96A",
  },
];

export const collections = [
  { id: "featured", name: "Featured" },
  { id: "new", name: "New Arrivals" },
  { id: "bestsellers", name: "Best Sellers" },
];
