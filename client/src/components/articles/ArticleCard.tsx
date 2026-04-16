import { Link } from "react-router-dom";
import { Clock, Eye } from "lucide-react";
import type { Post } from "@/data/mockData";
import {
  getPostCategoryBadgeProps,
  getPostCategoryName,
  getPostDisplayDate,
  getPostImageUrl,
  getPostViews,
} from "@/utils/postDisplay";

interface ArticleCardProps {
  post: Post | Record<string, unknown>;
  variant?: "default" | "horizontal" | "small";
}

const ArticleCard = ({ post, variant = "default" }: ArticleCardProps) => {
  const p = post as Record<string, unknown>;
  const raw = post as any;
  const categoryBadge = getPostCategoryBadgeProps(raw);
  const categoryName = getPostCategoryName(raw);
  const imageUrl = getPostImageUrl(raw);
  const displayDate = getPostDisplayDate(raw);
  const views = getPostViews(raw);
  const readTime = typeof p.readTime === "string" ? p.readTime : "—";

  if (variant === "horizontal") {
    return (
      <Link to={`/article/${String(p.slug)}`} className="flex gap-4 group">
        <img
          src={imageUrl}
          alt={String(p.title)}
          className="w-24 h-20 object-cover rounded-md shrink-0 group-hover:opacity-80 transition-opacity"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-heading font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {String(p.title)}
          </h4>
          <p className="text-xs text-muted-foreground mt-1">{displayDate}</p>
        </div>
      </Link>
    );
  }

  if (variant === "small") {
    return (
      <Link to={`/article/${String(p.slug)}`} className="group">
        <div className="relative overflow-hidden rounded-md">
          <img
            src={imageUrl}
            alt={String(p.title)}
            className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <span
            className={`absolute top-3 left-3 text-xs px-2 py-1 rounded font-medium ${categoryBadge.className}`}
            style={categoryBadge.style}
          >
            {categoryName}
          </span>
        </div>
        <h4 className="mt-3 text-sm font-heading font-semibold line-clamp-2 group-hover:text-primary transition-colors">
          {String(p.title)}
        </h4>
        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
          <span>{displayDate}</span>
        </div>
      </Link>
    );
  }


  return (
    <Link
      to={`/article/${String(p.slug)}`}
      className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border"
    >
  
      <div className="relative overflow-hidden h-48">
        <img
          src={imageUrl}
          alt={String(p.title)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span
          className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded font-medium ${categoryBadge.className}`}
          style={categoryBadge.style}
        >
          {categoryName}
        </span>
        {Boolean(p.featured) && (
          <span className="absolute top-3 right-3 bg-featured text-accent-foreground text-xs px-2 py-1 rounded font-bold">
            Featured
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-heading font-bold text-base line-clamp-2 group-hover:text-primary transition-colors">
          {String(p.title)}
        </h3>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{String(p.excerpt ?? "")}</p>
        <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{readTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye size={12} />
            <span>{views.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;