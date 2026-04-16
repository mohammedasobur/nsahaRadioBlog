import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import TopBar from "@/components/layout/TopBar";
import MainNav from "@/components/layout/MainNav";
import BreakingNewsTicker from "@/components/layout/BreakingNewsTicker";
import HeroSection from "@/components/articles/HeroSection";
import ArticleCard from "@/components/articles/ArticleCard";
import Sidebar from "@/components/widgets/Sidebar";
import Footer from "@/components/layout/Footer";
import { getPosts } from "@/api/posts";
import { getPublicSettings } from "@/api/settings";
import { Skeleton } from "@/components/ui/skeleton";

const Index = () => {
  const { data: postsRes, isLoading } = useQuery({
    queryKey: ["posts", { status: "published" }],
    queryFn: () => getPosts({ status: "published" }),
  });

  const { data: settingsRes } = useQuery({
    queryKey: ["publicSettings"],
    queryFn: getPublicSettings,
  });

  const posts = Array.isArray(postsRes?.data) ? postsRes.data : [];
  const settings = settingsRes?.data && typeof settingsRes.data === "object" ? settingsRes.data : {};
  const featuredPosts = posts.filter((p: any) => p.featured).slice(0, 5);
  const latestPosts = posts.filter((p: any) => !p.featured);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>N'Saha Radio 96.3 FM | Latest News from Ghana</title>
        <meta name="description" content={settings.tagline || "Your Voice, Your News"} />
        <meta property="og:title" content="N'Saha Radio 96.3 FM | Latest News from Ghana" />
        <meta property="og:description" content={settings.tagline || "Your Voice, Your News"} />
        <meta property="og:type" content="website" />
      </Helmet>

      <TopBar />
      <MainNav />
      <BreakingNewsTicker />

      {isLoading ? (
        <div className="container py-8">
          <Skeleton className="h-[400px] w-full rounded-lg" />
        </div>
      ) : (
        <HeroSection posts={featuredPosts.length > 0 ? featuredPosts : posts.slice(0, 5)} />
      )}

      {/* Main content */}
      <section className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full" />
              Latest News
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {isLoading ? (
                Array(6).fill(0).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="h-48 w-full rounded-lg" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))
              ) : (
                latestPosts.map((post: any) => (
                  <ArticleCard key={post._id} post={post} />
                ))
              )}
            </div>
          </div>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
