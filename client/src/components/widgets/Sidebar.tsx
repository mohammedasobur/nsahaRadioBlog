import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { getPosts } from "@/api/posts";
import { getCategories } from "@/api/categories";
import ArticleCard from "@/components/articles/ArticleCard";
import { toast } from "sonner";
import axiosInstance from "@/api/axiosInstance";
import { format } from "date-fns";

const subscribeNewsletter = (email: string) =>
  axiosInstance.post("/newsletter/subscribe", { email }).then((r) => r.data);

const Sidebar = () => {
  const [email, setEmail] = useState("");

  const { data: postsRes, isLoading: postsLoading } = useQuery({
    queryKey: ["popularPosts"],
    queryFn: () => getPosts({ status: "published", sort: "-views", limit: 5 }),
    staleTime: 2 * 60 * 1000,
  });

  const { data: categoriesRes, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000,
  });

  const popularPosts: any[] = Array.isArray(postsRes?.data)
    ? [...postsRes.data].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, 5)
    : [];

  const categories: any[] = Array.isArray(categoriesRes?.data)
    ? categoriesRes.data
    : [];

  const trendingTopics: string[] = categories.map((c: any) => c.name);

  const newsletterMutation = useMutation({
    mutationFn: subscribeNewsletter,
    onSuccess: () => {
      toast.success("Subscribed! Check your inbox.");
      setEmail("");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Subscription failed. Try again.");
    },
  });

  const handleSubscribe = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    newsletterMutation.mutate(email);
  };

  return (
    <aside className="space-y-8">

      {/* ── Popular Posts ─────────────────────────────────────────────────── */}
      <div className="bg-card rounded-lg border border-border p-5">
        <h3 className="font-heading font-bold text-base border-b border-border pb-3 mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full" />
          Popular Posts
        </h3>

        {postsLoading ? (
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex gap-3 items-start animate-pulse">
                <div className="w-8 h-6 bg-muted rounded shrink-0" />
                <div className="w-20 h-16 bg-muted rounded shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-muted rounded w-full" />
                  <div className="h-3 bg-muted rounded w-2/3" />
                  <div className="h-3 bg-muted rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : popularPosts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No posts yet.</p>
        ) : (
          <div className="space-y-4">
            {popularPosts.map((post, i) => (
              <div key={post._id} className="flex gap-3 items-start">
                {/* Rank number — exactly as original */}
                <span className="text-2xl font-heading font-bold text-primary/30 leading-none shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* ✅ Pass real post to ArticleCard with horizontal variant — same as original */}
                <ArticleCard post={post} variant="horizontal" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Categories ────────────────────────────────────────────────────── */}
      <div className="bg-card rounded-lg border border-border p-5">
        <h3 className="font-heading font-bold text-base border-b border-border pb-3 mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full" />
          Categories
        </h3>

        {categoriesLoading ? (
          <div className="space-y-2">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="h-9 bg-muted rounded-md animate-pulse" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No categories yet.</p>
        ) : (
          <ul className="space-y-1">
            {categories.map((cat: any) => (
              <li key={cat._id}>
                <Link
                  to={`/category/${cat.slug}`}
                  className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-muted transition-colors text-sm group"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: cat.color || "#E31E24" }}
                    />
                    <span className="text-foreground group-hover:text-primary transition-colors">
                      {cat.name}
                    </span>
                  </div>
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                    {cat.postCount ?? 0}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ── Newsletter ────────────────────────────────────────────────────── */}
      <div className="bg-primary rounded-lg p-6 text-primary-foreground">
        <h3 className="font-heading font-bold text-base mb-2">Subscribe to Newsletter</h3>
        <p className="text-sm opacity-80 mb-4">
          Get the latest news delivered to your inbox every morning.
        </p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
          placeholder="Email address"
          className="w-full px-4 py-2.5 rounded-md bg-primary-foreground/10 border border-primary-foreground/20 text-sm placeholder:text-primary-foreground/50 outline-none focus:border-primary-foreground/50 mb-2"
        />
        <button
          onClick={handleSubscribe}
          disabled={newsletterMutation.isPending}
          className="w-full bg-secondary text-secondary-foreground py-2.5 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {newsletterMutation.isPending ? (
            <><Loader2 size={14} className="animate-spin" /> Subscribing...</>
          ) : (
            "Sign Up"
          )}
        </button>
      </div>

      {/* ── Trending Topics ───────────────────────────────────────────────── */}
      {trendingTopics.length > 0 && (
        <div className="bg-card rounded-lg border border-border p-5">
          <h3 className="font-heading font-bold text-base border-b border-border pb-3 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-primary rounded-full" />
            Trending Topics
          </h3>
          <div className="flex flex-wrap gap-2">
            {trendingTopics.map((topic) => (
              <Link
                key={topic}
                to={`/category/${categories.find((c: any) => c.name === topic)?.slug ?? topic.toLowerCase()}`}
                className="text-xs bg-muted text-muted-foreground px-3 py-1.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {topic}
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;