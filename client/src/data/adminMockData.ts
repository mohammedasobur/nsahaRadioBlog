// Admin panel mock data

export interface AdminPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  author: string;
  status: "published" | "draft" | "scheduled";
  publishedAt: string;
  views: number;
  comments: number;
  featured: boolean;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor" | "author" | "subscriber";
  avatar: string;
  joinedAt: string;
  lastActive: string;
  postsCount: number;
  status: "active" | "suspended" | "inactive";
}

export interface AdminCategory {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  description: string;
  postCount: number;
  color: string;
}

export interface AdminMedia {
  id: number;
  filename: string;
  url: string;
  type: "image" | "video" | "document";
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  alt: string;
}

export interface AdminComment {
  id: number;
  postTitle: string;
  author: string;
  content: string;
  status: "approved" | "pending" | "spam";
  createdAt: string;
}

export interface AdminAd {
  id: number;
  name: string;
  position: "header" | "sidebar" | "inline" | "footer";
  status: "active" | "paused" | "expired";
  impressions: number;
  clicks: number;
  startDate: string;
  endDate: string;
}

export interface AdminSubscriber {
  id: number;
  email: string;
  status: "active" | "unsubscribed";
  subscribedAt: string;
}

export const adminPosts: AdminPost[] = [
  { id: 1, title: "Ghana's Economy Shows Strong Recovery in Q1 2026", slug: "ghana-economy-recovery-q1-2026", category: "Business", author: "Kwame Asante", status: "published", publishedAt: "2026-03-22", views: 2340, comments: 12, featured: true },
  { id: 2, title: "New Infrastructure Projects Transform Northern Region", slug: "infrastructure-northern-region", category: "Politics", author: "Ama Serwaa", status: "published", publishedAt: "2026-03-21", views: 1890, comments: 8, featured: true },
  { id: 3, title: "Black Stars Prepare for AFCON 2027 Qualifiers", slug: "black-stars-afcon-2027", category: "Sports", author: "Kofi Mensah", status: "published", publishedAt: "2026-03-20", views: 4120, comments: 34, featured: true },
  { id: 4, title: "Tech Startups in Accra Attract Record Foreign Investment", slug: "tech-startups-accra-investment", category: "Technology", author: "Efua Darko", status: "published", publishedAt: "2026-03-19", views: 3210, comments: 15, featured: false },
  { id: 5, title: "Traditional Festival Season Kicks Off Across Ghana", slug: "traditional-festival-season", category: "Culture", author: "Nana Agyei", status: "draft", publishedAt: "", views: 0, comments: 0, featured: false },
  { id: 6, title: "Health Ministry Launches Nationwide Vaccination Campaign", slug: "vaccination-campaign-2026", category: "Health", author: "Dr. Abena Osei", status: "published", publishedAt: "2026-03-17", views: 2780, comments: 6, featured: false },
  { id: 7, title: "Nollywood Stars Shine at Ghana Movie Awards", slug: "ghana-movie-awards-2026", category: "Entertainment", author: "Akosua Manu", status: "published", publishedAt: "2026-03-16", views: 5430, comments: 42, featured: false },
  { id: 8, title: "Cocoa Farmers Benefit from New Government Subsidies", slug: "cocoa-farmers-subsidies", category: "Business", author: "Yaw Boateng", status: "scheduled", publishedAt: "2026-04-01", views: 0, comments: 0, featured: false },
  { id: 9, title: "Education Reform Bill Gains Momentum in Parliament", slug: "education-reform-bill", category: "Politics", author: "Ama Serwaa", status: "draft", publishedAt: "", views: 0, comments: 0, featured: false },
  { id: 10, title: "Accra International Marathon 2026 Draws Record Entries", slug: "accra-marathon-2026", category: "Sports", author: "Kofi Mensah", status: "published", publishedAt: "2026-03-14", views: 1560, comments: 9, featured: false },
];

export const adminUsers: AdminUser[] = [
  { id: 1, name: "Kwame Asante", email: "kwame@nsaharadio.com", role: "admin", avatar: "", joinedAt: "2024-01-15", lastActive: "2026-03-22", postsCount: 45, status: "active" },
  { id: 2, name: "Ama Serwaa", email: "ama@nsaharadio.com", role: "editor", avatar: "", joinedAt: "2024-03-10", lastActive: "2026-03-21", postsCount: 32, status: "active" },
  { id: 3, name: "Kofi Mensah", email: "kofi@nsaharadio.com", role: "author", avatar: "", joinedAt: "2024-06-20", lastActive: "2026-03-20", postsCount: 28, status: "active" },
  { id: 4, name: "Efua Darko", email: "efua@nsaharadio.com", role: "author", avatar: "", joinedAt: "2024-09-01", lastActive: "2026-03-19", postsCount: 19, status: "active" },
  { id: 5, name: "Nana Agyei", email: "nana@nsaharadio.com", role: "author", avatar: "", joinedAt: "2025-01-12", lastActive: "2026-03-18", postsCount: 14, status: "active" },
  { id: 6, name: "Dr. Abena Osei", email: "abena@nsaharadio.com", role: "author", avatar: "", joinedAt: "2025-03-05", lastActive: "2026-03-17", postsCount: 11, status: "active" },
  { id: 7, name: "Akosua Manu", email: "akosua@nsaharadio.com", role: "editor", avatar: "", joinedAt: "2025-05-18", lastActive: "2026-03-16", postsCount: 22, status: "active" },
  { id: 8, name: "Yaw Boateng", email: "yaw@nsaharadio.com", role: "subscriber", avatar: "", joinedAt: "2025-08-30", lastActive: "2026-02-10", postsCount: 0, status: "inactive" },
];

export const adminCategories: AdminCategory[] = [
  { id: 1, name: "Politics", slug: "politics", parentId: null, description: "Political news and analysis", postCount: 24, color: "#2563EB" },
  { id: 2, name: "Business", slug: "business", parentId: null, description: "Business and financial news", postCount: 18, color: "#16A34A" },
  { id: 3, name: "Sports", slug: "sports", parentId: null, description: "Sports coverage and results", postCount: 32, color: "#F97316" },
  { id: 4, name: "Entertainment", slug: "entertainment", parentId: null, description: "Entertainment and celebrity news", postCount: 15, color: "#9333EA" },
  { id: 5, name: "Technology", slug: "technology", parentId: null, description: "Tech news and innovations", postCount: 21, color: "#0891B2" },
  { id: 6, name: "Health", slug: "health", parentId: null, description: "Health and wellness news", postCount: 12, color: "#F43F5E" },
  { id: 7, name: "Culture", slug: "culture", parentId: null, description: "Cultural events and traditions", postCount: 9, color: "#D97706" },
  { id: 8, name: "Football", slug: "football", parentId: 3, description: "Football news and match reports", postCount: 18, color: "#F97316" },
  { id: 9, name: "Local Politics", slug: "local-politics", parentId: 1, description: "Local government and regional politics", postCount: 8, color: "#2563EB" },
];

export const adminMedia: AdminMedia[] = [
  { id: 1, filename: "economy-recovery.jpg", url: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=300&fit=crop", type: "image", size: "1.2 MB", uploadedBy: "Kwame Asante", uploadedAt: "2026-03-22", alt: "Ghana economy chart" },
  { id: 2, filename: "northern-roads.jpg", url: "https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?w=400&h=300&fit=crop", type: "image", size: "980 KB", uploadedBy: "Ama Serwaa", uploadedAt: "2026-03-21", alt: "Road construction" },
  { id: 3, filename: "black-stars-team.jpg", url: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop", type: "image", size: "1.5 MB", uploadedBy: "Kofi Mensah", uploadedAt: "2026-03-20", alt: "Football team" },
  { id: 4, filename: "tech-hub.jpg", url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop", type: "image", size: "2.1 MB", uploadedBy: "Efua Darko", uploadedAt: "2026-03-19", alt: "Tech workspace" },
  { id: 5, filename: "festival.jpg", url: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=300&fit=crop", type: "image", size: "1.8 MB", uploadedBy: "Nana Agyei", uploadedAt: "2026-03-18", alt: "Cultural festival" },
  { id: 6, filename: "vaccination.jpg", url: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop", type: "image", size: "850 KB", uploadedBy: "Dr. Abena Osei", uploadedAt: "2026-03-17", alt: "Vaccination campaign" },
  { id: 7, filename: "press-release.pdf", url: "#", type: "document", size: "340 KB", uploadedBy: "Ama Serwaa", uploadedAt: "2026-03-15", alt: "" },
  { id: 8, filename: "interview-clip.mp4", url: "#", type: "video", size: "45 MB", uploadedBy: "Kofi Mensah", uploadedAt: "2026-03-14", alt: "Interview video" },
];

export const adminComments: AdminComment[] = [
  { id: 1, postTitle: "Ghana's Economy Shows Strong Recovery", author: "John Doe", content: "Great analysis of the economic situation. Very informative!", status: "approved", createdAt: "2026-03-22" },
  { id: 2, postTitle: "Black Stars Prepare for AFCON", author: "Akua Mensah", content: "I'm excited about the new squad selection!", status: "approved", createdAt: "2026-03-21" },
  { id: 3, postTitle: "Tech Startups in Accra", author: "SpamBot123", content: "Buy cheap products at www.spam-link.com", status: "spam", createdAt: "2026-03-20" },
  { id: 4, postTitle: "Ghana Movie Awards", author: "Kwesi Appiah", content: "The awards ceremony was fantastic this year.", status: "pending", createdAt: "2026-03-19" },
  { id: 5, postTitle: "Infrastructure Projects", author: "Mary Owusu", content: "When will the road in my area be completed?", status: "pending", createdAt: "2026-03-18" },
  { id: 6, postTitle: "Vaccination Campaign", author: "Health Advocate", content: "This is a great initiative. More awareness needed.", status: "approved", createdAt: "2026-03-17" },
];

export const adminAds: AdminAd[] = [
  { id: 1, name: "MTN Banner - Header", position: "header", status: "active", impressions: 45200, clicks: 1230, startDate: "2026-03-01", endDate: "2026-04-30" },
  { id: 2, name: "Vodafone Sidebar", position: "sidebar", status: "active", impressions: 32100, clicks: 890, startDate: "2026-03-01", endDate: "2026-03-31" },
  { id: 3, name: "Ghana Tourism Inline", position: "inline", status: "paused", impressions: 12400, clicks: 340, startDate: "2026-02-15", endDate: "2026-05-15" },
  { id: 4, name: "Election Campaign Ad", position: "header", status: "expired", impressions: 78900, clicks: 4500, startDate: "2026-01-01", endDate: "2026-02-28" },
];

export const adminSubscribers: AdminSubscriber[] = [
  { id: 1, email: "reader1@gmail.com", status: "active", subscribedAt: "2026-01-15" },
  { id: 2, email: "newsfan@yahoo.com", status: "active", subscribedAt: "2026-02-03" },
  { id: 3, email: "sports.lover@outlook.com", status: "active", subscribedAt: "2026-02-18" },
  { id: 4, email: "politics.watcher@gmail.com", status: "unsubscribed", subscribedAt: "2025-11-20" },
  { id: 5, email: "techie@gmail.com", status: "active", subscribedAt: "2026-03-01" },
  { id: 6, email: "culture.fan@hotmail.com", status: "active", subscribedAt: "2026-03-10" },
];

export const dashboardStats = {
  totalPosts: 156,
  totalViews: 234500,
  totalUsers: 1245,
  totalComments: 3420,
  postsThisMonth: 24,
  viewsThisMonth: 45600,
  newUsersThisMonth: 89,
  commentsThisMonth: 256,
  trafficData: [
    { day: "Mon", views: 4200, visitors: 1800 },
    { day: "Tue", views: 5100, visitors: 2200 },
    { day: "Wed", views: 4800, visitors: 2000 },
    { day: "Thu", views: 6200, visitors: 2800 },
    { day: "Fri", views: 5500, visitors: 2400 },
    { day: "Sat", views: 3800, visitors: 1600 },
    { day: "Sun", views: 3200, visitors: 1400 },
  ],
  categoryDistribution: [
    { name: "Sports", value: 32 },
    { name: "Politics", value: 24 },
    { name: "Technology", value: 21 },
    { name: "Business", value: 18 },
    { name: "Entertainment", value: 15 },
    { name: "Health", value: 12 },
    { name: "Culture", value: 9 },
  ],
  recentActivity: [
    { action: "Published", item: "Ghana's Economy Shows Strong Recovery", user: "Kwame Asante", time: "2 hours ago" },
    { action: "Commented on", item: "Black Stars Prepare for AFCON", user: "Akua Mensah", time: "4 hours ago" },
    { action: "Uploaded", item: "economy-recovery.jpg", user: "Kwame Asante", time: "5 hours ago" },
    { action: "Edited", item: "Tech Startups in Accra", user: "Efua Darko", time: "6 hours ago" },
    { action: "New subscriber", item: "culture.fan@hotmail.com", user: "System", time: "8 hours ago" },
  ],
};
