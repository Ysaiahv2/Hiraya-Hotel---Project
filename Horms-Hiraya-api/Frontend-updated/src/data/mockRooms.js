export const mockRooms = [
  {
    id: "standard",
    name: "Standard Room",
    maxGuests: 1,
    price: 1500,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop",
    tagline: "Comfortable single bed with premium linens, ideal for the solo traveler.",
    amenities: ["Comfortable Single Bed", "Individually Controlled Air Conditioning", "Complimentary High-Speed Wi-Fi", "Flat-Screen Smart TV with Cable Channels", "Work Desk and Comfortable Chair", "Private Bathroom with Hot and Cold Shower", "Complimentary Toiletries and Fresh Towels"],
  },
  {
    id: "premier",
    name: "Premier Room",
    maxGuests: 2,
    price: 2500,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
    tagline: "King-size bed and a comfortable lounge seating area for two.",
    amenities: ["King-Size Bed with Premium Linens", "Individually Controlled Air Conditioning", "Complimentary High-Speed Wi-Fi", "55-inch Smart TV with Premium Cable Channels", "Comfortable Lounge Seating Area", "Executive Work Desk and Ergonomic Chair", "Complimentary Coffee and Tea Making Facilities", "Private Bathroom with Hot and Cold Rain Shower"],
  },
  {
    id: "junior-suite",
    name: "Junior Suite",
    maxGuests: 3,
    price: 3500,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop",
    tagline: "Luxurious king bed with an elegant lounge and seating area.",
    amenities: ["Luxurious King-Size Bed with Premium Linens", "Elegant Lounge and Seating Area", "Individually Controlled Air Conditioning", "Complimentary High-Speed Wi-Fi", "55-inch Smart TV with Premium Cable Channels", "Executive Work Desk and Comfortable Chair", "Complimentary Coffee and Tea Making Facilities", "Spacious Private Bathroom with Hot and Cold Rain Shower", "Luxury Toiletries, Bathrobes, Slippers, and Fresh Towels"],
  },
  {
    id: "executive",
    name: "Executive Room",
    maxGuests: 5,
    price: 4500,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop",
    tagline: "Plush king bed with complimentary evening cocktails and gourmet hors d'oeuvres.",
    amenities: ["Plush King-Size Bed with Ultra-Premium Egyptian Cotton Linens", "Complimentary Evening Cocktails and Gourmet Hors d'oeuvres", "Smart Climate Control with Individually Adjustable Air Conditioning", "Ultra-Fast Dedicated Wi-Fi for Seamless Remote Working", "65-inch 4K Smart TV with Premium International Channels", "En-Suite Marble Bathroom with a Soaking Tub and Rain Shower", "VIP Amenities: Premium Toiletries, Plush Robes, and Slippers"],
  },
  {
    id: "grand-deluxe",
    name: "Grand Deluxe Room",
    maxGuests: 3,
    price: 5500,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
    tagline: "A palace-inspired layout with an opulent master bedroom and ritzy living salon.",
    amenities: ["Extraordinary Sense of Space with a Grand, Palace-Inspired Layout", "Opulent Master Bedroom with a Canopy King Bed", "Ritzy Living Room Salon Separated by Grand Archways", "Plush Silk Velvet Sofa with Custom-Designed Accent Cushions", "Floor-to-Ceiling French Doors with Scenic Garden or Street Views", "En-Suite Imperial Marble Bathroom with a Deep Soaking Tub and Rainfall Shower"],
  },
];

export const mockRatePlans = (basePrice) => [
  {
    id: "best-available",
    name: "Best Available Rate — Room With Breakfast",
    price: basePrice,
    perks: ["Breakfast Included", "Free Cancellation Policy", "Secure Payment", "Complimentary Wifi Access"],
  },
  {
    id: "room-only",
    name: "Room Only Rate",
    price: Math.round(basePrice * 0.85),
    perks: ["Non-Refundable", "Secure Payment", "Complimentary Wifi Access"],
  },
];
