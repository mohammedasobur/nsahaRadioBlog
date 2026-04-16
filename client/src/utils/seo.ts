export const articleSchema = (post: any) => ({
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": post.title,
  "image": [post.featuredImage],
  "datePublished": post.publishedAt || post.createdAt,
  "dateModified": post.updatedAt || post.createdAt,
  "author": {
    "@type": "Person",
    "name": post.author?.name
  }
});

export const breadcrumbSchema = (items: { name: string, item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.item
  }))
});
