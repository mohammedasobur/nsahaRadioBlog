import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Facebook, Twitter, Share2, Clock, Eye, ChevronRight, Printer, MessageCircle, ThumbsUp, Reply } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import TopBar from "@/components/layout/TopBar";
import MainNav from "@/components/layout/MainNav";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/widgets/Sidebar";
import ArticleCard from "@/components/articles/ArticleCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { getPostBySlug, getRelatedPosts } from "@/api/posts";
import { getComments, createComment, likeComment } from "@/api/comments";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { format } from "date-fns";
import { articleSchema, breadcrumbSchema } from "@/utils/seo";

const CommentItem = ({ comment, depth = 0, postId }: { comment: any; depth?: number; postId: string }) => {
  const [showReply, setShowReply] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const replyMutation = useMutation({
    mutationFn: (data: any) => createComment(postId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      setReplyContent("");
      setShowReply(false);
      toast.success("Reply submitted for approval");
    },
  });

  const likeMutation = useMutation({
    mutationFn: () => likeComment(comment._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
    },
  });

  const handleReply = () => {
    if (!replyContent) return;
    replyMutation.mutate({ content: replyContent, parent: comment._id });
  };

  return (
    <div className={`${depth > 0 ? "ml-8 border-l-2 border-border pl-4" : ""}`}>
      <div className="flex gap-3 py-4">
        <img
          src={comment.author?.avatar || `https://ui-avatars.com/api/?name=${comment.author?.name || comment.guestName}`}
          alt={comment.author?.name || comment.guestName}
          className="w-10 h-10 rounded-full shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-sm text-foreground">{comment.author?.name || comment.guestName}</span>
            <span className="text-xs text-muted-foreground">{format(new Date(comment.createdAt), "MMM d, yyyy")}</span>
          </div>
          <p className="text-sm text-foreground/80 mt-1">{comment.content}</p>
          <div className="flex items-center gap-4 mt-2">
            <button
              onClick={() => likeMutation.mutate()}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <ThumbsUp size={13} /> {comment.likes}
            </button>
            <button
              onClick={() => setShowReply(!showReply)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <Reply size={13} /> Reply
            </button>
          </div>
          {showReply && (
            <div className="mt-3 flex gap-2">
              <Input
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write a reply..."
                className="text-sm h-9"
              />
              <Button size="sm" onClick={handleReply} disabled={replyMutation.isPending} className="h-9 shrink-0">
                {replyMutation.isPending ? "..." : "Reply"}
              </Button>
            </div>
          )}
        </div>
      </div>
      {comment.replies?.map((r: any) => (
        <CommentItem key={r._id} comment={r} depth={depth + 1} postId={postId} />
      ))}
    </div>
  );
};

// ─── Skeleton loading state (keeps full layout so theme never drops) ───────────
const ArticlePageSkeleton = () => (
  <div className="min-h-screen bg-background">
    <TopBar />
    <MainNav />
    <div className="container py-6">
      <div className="flex items-center gap-1 mb-6">
        <Skeleton className="h-4 w-10" />
        <Skeleton className="h-4 w-4 rounded-full" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-4 rounded-full" />
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-6 w-24 rounded" />
          <Skeleton className="h-10 w-full rounded" />
          <Skeleton className="h-8 w-3/4 rounded" />
          <div className="flex gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-80 w-full rounded-lg" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/6" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-lg" />
          <Skeleton className="h-48 w-full rounded-lg" />
          <Skeleton className="h-48 w-full rounded-lg" />
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

// ─── Main Component ────────────────────────────────────────────────────────────
const ArticlePage = () => {
  const { slug } = useParams();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [commentContent, setCommentContent] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");

  const { data: postRes, isLoading: postLoading } = useQuery({
    queryKey: ["post", slug],
    queryFn: () => getPostBySlug(slug!),
    enabled: !!slug,
  });

  const post = postRes?.data;

  const { data: commentsRes } = useQuery({
    queryKey: ["comments", post?._id],
    queryFn: () => getComments(post._id),
    enabled: !!post?._id,
  });

  const comments = Array.isArray(commentsRes?.data) ? commentsRes.data : [];

  const { data: relatedRes } = useQuery({
    queryKey: ["related", slug],
    queryFn: () => getRelatedPosts(slug!),
    enabled: !!slug,
  });

  const related = Array.isArray(relatedRes?.data) ? relatedRes.data : [];

  const commentMutation = useMutation({
    mutationFn: (data: any) => createComment(post._id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", post._id] });
      setCommentContent("");
      setGuestName("");
      setGuestEmail("");
      toast.success(user ? "Comment posted" : "Comment submitted for approval");
    },
  });

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent) return;
    const data: any = { content: commentContent };
    if (!user) {
      if (!guestName || !guestEmail) {
        toast.error("Please provide name and email");
        return;
      }
      data.guestName = guestName;
      data.guestEmail = guestEmail;
    }
    commentMutation.mutate(data);
  };

  const handlePrint = () => window.print();

  // ── Loading: render full layout so ThemeProvider context is never abandoned ──
  if (postLoading) return <ArticlePageSkeleton />;

  // ── Not found ──────────────────────────────────────────────────────────────
  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <TopBar />
        <MainNav />
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Article Not Found</h1>
          <Link to="/" className="text-primary hover:underline">← Back to Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const breadcrumbs = [
    { name: "Home", item: `${window.location.origin}/` },
    { name: post.category?.name, item: `${window.location.origin}/category/${post.category?.slug}` },
    { name: post.title, item: `${window.location.origin}/article/${post.slug}` },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{post.seo?.metaTitle || `N'Saha Radio | ${post.title}`}</title>
        <meta name="description" content={post.seo?.metaDescription || post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.featuredImage} />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(articleSchema(post))}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(breadcrumbs))}</script>
      </Helmet>

      <TopBar />
      <MainNav />

      {/* Breadcrumb */}
      <div className="container py-4">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/category/${post.category?.slug}`} className="hover:text-primary">{post.category?.name}</Link>
          <ChevronRight size={14} />
          <span className="text-foreground line-clamp-1">{post.title}</span>
        </nav>
      </div>

      <article className="container pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">

            <span
              className="text-primary-foreground text-xs px-3 py-1 rounded font-medium"
              style={{ backgroundColor: post.category?.color || "#E31E24" }}
            >
              {post.category?.name}
            </span>

            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
              <span><strong className="text-foreground">{post.author?.name}</strong></span>
              <span>{format(new Date(post.createdAt), "MMMM d, yyyy")}</span>
              <span className="flex items-center gap-1"><Clock size={14} />{post.readTime}</span>
              <span className="flex items-center gap-1"><Eye size={14} />{post.views?.toLocaleString()} views</span>
            </div>

            {/* Share + Print */}
            <div className="flex items-center gap-2 mt-4 mb-6">
              <span className="text-sm text-muted-foreground mr-1">Share:</span>
              {[Facebook, Twitter, Share2].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground"
                >
                  <Icon size={14} />
                </button>
              ))}
              <button
                onClick={handlePrint}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground"
                title="Print this article"
              >
                <Printer size={14} />
              </button>
            </div>

            <img
              src={post.featuredImage || "/placeholder.svg"}
              alt={post.title}
              className="w-full h-64 sm:h-96 object-cover rounded-lg mb-8"
            />

            <div
              className="prose prose-lg max-w-none text-foreground drop-cap"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-border">
              {post.tags?.map((tag: any) => (
                <span key={tag._id} className="text-xs bg-muted text-muted-foreground px-3 py-1.5 rounded-full">
                  {tag.name}
                </span>
              ))}
            </div>

            {/* Comments */}
            <div className="mt-12 border-t border-border pt-8">
              <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-2">
                <MessageCircle size={20} className="text-primary" />
                Comments ({comments.length})
              </h3>

              <form onSubmit={handleCommentSubmit} className="bg-muted/50 rounded-lg p-4 mb-8 space-y-4">
                <h4 className="font-medium text-sm">Leave a Comment</h4>
                {!user && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      placeholder="Your Name"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                    />
                    <Input
                      type="email"
                      placeholder="Your Email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      required
                    />
                  </div>
                )}
                <Textarea
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  placeholder="Share your thoughts on this article..."
                  className="min-h-[100px]"
                  required
                />
                <div className="flex justify-end">
                  <Button type="submit" size="sm" disabled={commentMutation.isPending}>
                    {commentMutation.isPending ? "Posting..." : "Post Comment"}
                  </Button>
                </div>
              </form>

              <div className="divide-y divide-border">
                {comments.filter((c: any) => !c.parent).map((comment: any) => (
                  <CommentItem key={comment._id} comment={comment} postId={post._id} />
                ))}
              </div>
            </div>

            {/* Related Articles */}
            <div className="mt-12">
              <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-primary rounded-full" />
                Related Articles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map((p: any) => (
                  <ArticleCard key={p._id} post={p} variant="small" />
                ))}
              </div>
            </div>
          </div>

          <Sidebar />
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default ArticlePage;