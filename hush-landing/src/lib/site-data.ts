export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Our Stories", href: "#stories" },
  { label: "Rooms", href: "#cottages" },
  { label: "Workation", href: "#workation" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ's", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
] as const;

export type Stay = {
  name: string;
  image: string;
  guests: string;
  bedrooms: string;
  price: string;
};

export const STAYS: Stay[] = [
  {
    name: "Wooden Cottage",
    image:
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1400&q=80",
    guests: "Guests 4",
    bedrooms: "Bedroom 2",
    price: "From $325 / night",
  },
  {
    name: "Texan Styled Cottages",
    image:
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1400&q=80",
    guests: "Guests 6",
    bedrooms: "Bedroom 3",
    price: "From $380 / night",
  },
  {
    name: "Swiss Tents",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1400&q=80",
    guests: "Guests 2",
    bedrooms: "Bedroom 1",
    price: "From $210 / night",
  },
  {
    name: "Glamp Tents",
    image:
      "https://images.unsplash.com/photo-1478131143088-1e13c88e0bb5?auto=format&fit=crop&w=1400&q=80",
    guests: "Guests 2",
    bedrooms: "Bedroom 1",
    price: "From $240 / night",
  },
  {
    name: "Tents",
    image:
      "https://images.unsplash.com/photo-1523987351521-9a0dfc9713a5?auto=format&fit=crop&w=1400&q=80",
    guests: "Guests 2",
    bedrooms: "Shared",
    price: "From $120 / night",
  },
  {
    name: "Dormitory",
    image:
      "https://images.unsplash.com/photo-1555854877-abb4f466dd7c?auto=format&fit=crop&w=1400&q=80",
    guests: "Guests 8+",
    bedrooms: "Shared",
    price: "From $65 / night",
  },
  {
    name: "Standard Room",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
    guests: "Guests 2",
    bedrooms: "Bedroom 1",
    price: "From $180 / night",
  },
];
