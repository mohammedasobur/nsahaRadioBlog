import { useQuery } from "@tanstack/react-query";
import { getBreakingNews } from "@/api/posts";
import { Link } from "react-router-dom";

const BreakingNewsTicker = () => {
  const { data: res, isLoading } = useQuery({
    queryKey: ["breakingNews"],
    queryFn: getBreakingNews,
    staleTime: 60 * 1000, // refresh every minute
    refetchInterval: 60 * 1000,
  });

  const posts: any[] = Array.isArray(res?.data) ? res.data : [];

  // While loading or empty, show a placeholder so layout doesn't collapse
  if (isLoading || posts.length === 0) {
    return (
      <div className="bg-primary overflow-hidden">
        <div className="container flex items-center">
          <span className="bg-secondary text-secondary-foreground px-4 py-2 text-xs font-heading font-bold uppercase whitespace-nowrap shrink-0">
            Breaking News
          </span>
          <div className="py-2 pl-4">
            <span className="text-primary-foreground/60 text-sm animate-pulse">
              Loading latest news...
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Duplicate the list so the ticker loops seamlessly without a gap
  const tickerItems = [...posts, ...posts];

  return (
    <div className="bg-primary overflow-hidden">
      <div className="container flex items-center">
        <span className="bg-secondary text-secondary-foreground px-4 py-2 text-xs font-heading font-bold uppercase whitespace-nowrap shrink-0">
          Breaking News
        </span>
        <div className="overflow-hidden py-2 pl-4">
          <div className="animate-ticker whitespace-nowrap text-primary-foreground text-sm">
            {tickerItems.map((post, i) => (
              <Link
                key={`${post._id}-${i}`}
                to={`/article/${post.slug}`}
                className="mx-8 hover:underline underline-offset-2 transition-all"
              >
                • {post.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreakingNewsTicker;