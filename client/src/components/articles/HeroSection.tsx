import { Link } from "react-router-dom";
import type { Post } from "@/data/mockData";
import {
  getPostAuthorDisplayName,
  getPostCategoryBadgeProps,
  getPostCategoryName,
  getPostDisplayDate,
  getPostImageUrl,
} from "@/utils/postDisplay";

interface HeroSectionProps {
  posts: (Post | Record<string, unknown>)[];
}

const HeroSection = ({ posts }: HeroSectionProps) => {
  const featured = posts.filter((p) => (p as any).featured);
  const main = featured[0] as any;
  const side = featured.slice(1, 3);

  if (!main) return null;

  const mainBadge = getPostCategoryBadgeProps(main);
  const mainCategoryName = getPostCategoryName(main);

  return (
    <section className="container py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* ── Main featured card ── */}
        <Link
          to={`/article/${main.slug}`}
          className="lg:col-span-2 relative group rounded-lg overflow-hidden block"
        >
          <img
            src={getPostImageUrl(main)}
            alt={main.title}
            className="w-full h-64 sm:h-80 lg:h-[420px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span
              className={`text-xs px-3 py-1 rounded font-medium ${mainBadge.className}`}
              style={mainBadge.style}
            >
              {mainCategoryName}
            </span>
            <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-secondary-foreground mt-3 leading-tight group-hover:text-primary transition-colors">
              {main.title}
            </h2>
            <p className="text-secondary-foreground/70 text-sm mt-2 line-clamp-2 hidden sm:block">
              {main.excerpt}
            </p>
            <div className="flex items-center gap-3 mt-3 text-xs text-secondary-foreground/60">
              <span>{getPostAuthorDisplayName(main)}</span>
              <span>•</span>
              <span>{getPostDisplayDate(main)}</span>
              <span>•</span>
              <span>{typeof main.readTime === "string" ? main.readTime : "—"} read</span>
            </div>
          </div>
        </Link>

        <div className="flex flex-col gap-4 lg:h-[420px]">
          {side.map((post) => {
            const raw = post as any;
            const badge = getPostCategoryBadgeProps(raw);
            return (
              <Link
                key={raw._id ?? raw.id}
                to={`/article/${raw.slug}`}
                className="relative group rounded-lg overflow-hidden flex-1"
              >
                {/* 
                  inset-0 absolute image: the Link's height is controlled by flex-1
                  on the parent column (lg:h-[420px]), NOT by the image's natural size.
                  object-cover crops whatever image shape arrives.
                */}
                <img
                  src={getPostImageUrl(raw)}
                  alt={raw.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span
                    className={`text-xs px-2 py-0.5 rounded font-medium ${badge.className}`}
                    style={badge.style}
                  >
                    {getPostCategoryName(raw)}
                  </span>
                  <h3 className="font-heading text-sm sm:text-base font-bold text-secondary-foreground mt-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {raw.title}
                  </h3>
                  <span className="text-xs text-secondary-foreground/60 mt-1 block">
                    {getPostDisplayDate(raw)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HeroSection;