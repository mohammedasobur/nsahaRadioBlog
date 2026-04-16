import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import TopBar from "@/components/layout/TopBar";
import MainNav from "@/components/layout/MainNav";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/widgets/Sidebar";
import ArticleCard from "@/components/articles/ArticleCard";
import { getCategoryWithPosts } from "@/api/categories";
import { Skeleton } from "@/components/ui/skeleton";

const CategoryPage = () => {
  const { slug } = useParams();
  const { data: res, isLoading } = useQuery({
    queryKey: ["category", slug],
    queryFn: () => getCategoryWithPosts(slug!),
    enabled: !!slug,
  });

  const category = res?.data?.category;
  const posts = Array.isArray(res?.data?.posts) ? res.data.posts : [];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{category?.name ? `${category.name} News | N'Saha Radio` : "News Category | N'Saha Radio"}</title>
        <meta property="og:type" content="website" />
      </Helmet>

      <TopBar />
      <MainNav />

      <section className="container py-8">
        {isLoading ? (
          <Skeleton className="h-10 w-48 mb-4" />
        ) : (
          <h1 className="font-heading text-2xl sm:text-3xl font-bold mb-2 capitalize">
            {category?.name || "Category"}
          </h1>
        )}
        <p className="text-muted-foreground text-sm mb-8">
          {posts.length} article{posts.length !== 1 ? "s" : ""} found
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {Array(6).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-64 w-full rounded-lg" />
                ))}
              </div>
            ) : posts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {posts.map((post: any) => (
                  <ArticleCard key={post._id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">No articles found in this category.</p>
              </div>
            )}
          </div>
          <Sidebar />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CategoryPage;
