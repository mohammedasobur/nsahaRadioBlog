export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  categoryColor: string;
  image: string;
  author: { name: string; avatar: string };
  date: string;
  readTime: string;
  views: number;
  featured?: boolean;
}

export const categories = [
  { name: "Politics", slug: "politics", color: "bg-blue-600", count: 24 },
  { name: "Business", slug: "business", color: "bg-green-600", count: 18 },
  { name: "Sports", slug: "sports", color: "bg-orange-500", count: 32 },
  { name: "Entertainment", slug: "entertainment", color: "bg-purple-600", count: 15 },
  { name: "Technology", slug: "technology", color: "bg-cyan-600", count: 21 },
  { name: "Health", slug: "health", color: "bg-rose-500", count: 12 },
  { name: "Culture", slug: "culture", color: "bg-amber-600", count: 9 },
];

const unsplashImg = (id: string) => `https://images.unsplash.com/${id}?w=800&h=500&fit=crop`;

export const posts: Post[] = [
  {
    id: 1,
    title: "Ghana's Economy Shows Strong Recovery in Q1 2026",
    slug: "ghana-economy-recovery-q1-2026",
    excerpt: "Ghana's GDP growth exceeded expectations with a 6.2% increase in the first quarter, driven by strong performance in the services and agriculture sectors.",
    content: "",
    category: "Business",
    categoryColor: "bg-green-600",
    image: unsplashImg("photo-1526304640581-d334cdbbf45e"),
    author: { name: "Kwame Asante", avatar: "" },
    date: "March 22, 2026",
    readTime: "5 min",
    views: 2340,
    featured: true,
  },
  {
    id: 2,
    title: "New Infrastructure Projects Transform Northern Region",
    slug: "infrastructure-northern-region",
    excerpt: "Major road and bridge construction projects are bringing unprecedented connectivity to communities across the Northern Region of Ghana.",
    content: "",
    category: "Politics",
    categoryColor: "bg-blue-600",
    image: unsplashImg("photo-1590012314607-cda9d9b699ae"),
    author: { name: "Ama Serwaa", avatar: "" },
    date: "March 21, 2026",
    readTime: "4 min",
    views: 1890,
    featured: true,
  },
  {
    id: 3,
    title: "Black Stars Prepare for AFCON 2027 Qualifiers",
    slug: "black-stars-afcon-2027",
    excerpt: "Coach announces a 30-man squad for the upcoming Africa Cup of Nations qualifiers, featuring several new faces from the domestic league.",
    content: "",
    category: "Sports",
    categoryColor: "bg-orange-500",
    image: unsplashImg("photo-1431324155629-1a6deb1dec8d"),
    author: { name: "Kofi Mensah", avatar: "" },
    date: "March 20, 2026",
    readTime: "3 min",
    views: 4120,
    featured: true,
  },
  {
    id: 4,
    title: "Tech Startups in Accra Attract Record Foreign Investment",
    slug: "tech-startups-accra-investment",
    excerpt: "Accra's vibrant tech ecosystem has attracted over $500 million in venture capital funding in 2026, positioning Ghana as West Africa's tech hub.",
    content: "",
    category: "Technology",
    categoryColor: "bg-cyan-600",
    image: unsplashImg("photo-1519389950473-47ba0277781c"),
    author: { name: "Efua Darko", avatar: "" },
    date: "March 19, 2026",
    readTime: "6 min",
    views: 3210,
  },
  {
    id: 5,
    title: "Traditional Festival Season Kicks Off Across Ghana",
    slug: "traditional-festival-season",
    excerpt: "From Homowo to Hogbetsotso, Ghana's rich cultural heritage takes center stage as communities celebrate their annual traditional festivals.",
    content: "",
    category: "Culture",
    categoryColor: "bg-amber-600",
    image: unsplashImg("photo-1516026672322-bc52d61a55d5"),
    author: { name: "Nana Agyei", avatar: "" },
    date: "March 18, 2026",
    readTime: "4 min",
    views: 1560,
  },
  {
    id: 6,
    title: "Health Ministry Launches Nationwide Vaccination Campaign",
    slug: "vaccination-campaign-2026",
    excerpt: "A comprehensive immunization program targeting children under five has been rolled out across all 16 regions of Ghana.",
    content: "",
    category: "Health",
    categoryColor: "bg-rose-500",
    image: unsplashImg("photo-1584515933487-779824d29309"),
    author: { name: "Dr. Abena Osei", avatar: "" },
    date: "March 17, 2026",
    readTime: "5 min",
    views: 2780,
  },
  {
    id: 7,
    title: "Nollywood Stars Shine at Ghana Movie Awards",
    slug: "ghana-movie-awards-2026",
    excerpt: "The annual Ghana Movie Awards celebrated the best of West African cinema with a star-studded ceremony in Accra.",
    content: "",
    category: "Entertainment",
    categoryColor: "bg-purple-600",
    image: unsplashImg("photo-1489599849927-2ee91cede3ba"),
    author: { name: "Akosua Manu", avatar: "" },
    date: "March 16, 2026",
    readTime: "3 min",
    views: 5430,
  },
  {
    id: 8,
    title: "Cocoa Farmers Benefit from New Government Subsidies",
    slug: "cocoa-farmers-subsidies",
    excerpt: "The government announces a new subsidy program aimed at supporting cocoa farmers with improved seedlings and fertilizers.",
    content: "",
    category: "Business",
    categoryColor: "bg-green-600",
    image: unsplashImg("photo-1506905925346-21bda4d32df4"),
    author: { name: "Yaw Boateng", avatar: "" },
    date: "March 15, 2026",
    readTime: "4 min",
    views: 1230,
  },
];

export const breakingNews = [
  "Breaking: Parliament approves new education reform bill",
  "Gold prices surge to record high benefiting Ghana's mining sector",
  "Tropical storm warning issued for coastal regions",
  "President announces new diplomatic ties with Asian nations",
];

export const trendingTopics = [
  "AFCON 2027", "Ghana Economy", "Tech Innovation", "Climate Action",
  "Education Reform", "Healthcare", "Infrastructure", "Digital Ghana",
];
