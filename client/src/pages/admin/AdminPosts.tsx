import { useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPosts, createPost, updatePost, deletePost } from "@/api/posts";
import { getCategories } from "@/api/categories";
import { uploadFile } from "@/api/media";
import AdminPostRichEditor from "@/components/admin/AdminPostRichEditor";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Pencil, Trash2, Eye, Star, Upload } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

function slugifyTitle(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminPosts() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [editorKey, setEditorKey] = useState(0);
  const [imageUploading, setImageUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    featuredImage: "",
    category: "",
    status: "draft",
    featured: false,
  });

  const { data: postsRes, isLoading } = useQuery({
    queryKey: ["adminPosts", search, filterStatus],
    queryFn: () => getPosts({ search, status: filterStatus === "all" ? undefined : filterStatus }),
  });

  const { data: categoriesRes } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const posts = Array.isArray(postsRes?.data) ? postsRes.data : [];
  const categories = Array.isArray(categoriesRes?.data) ? categoriesRes.data : [];

  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminPosts"] });
      toast.success("Post created successfully");
      setDialogOpen(false);
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || "Could not create post");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => updatePost(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminPosts"] });
      toast.success("Post updated successfully");
      setDialogOpen(false);
    },
    onError: (e: any) => {
      toast.error(e?.response?.data?.message || "Could not update post");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminPosts"] });
      toast.success("Post deleted successfully");
      setDeleteDialogOpen(false);
    },
  });

  const bumpEditor = () => setEditorKey((k) => k + 1);

  const openCreate = () => {
    setEditingPost(null);
    setSlugTouched(false);
    setForm({
      title: "",
      slug: "",
      content: "<p></p>",
      featuredImage: "",
      category: categories[0]?._id || "",
      status: "draft",
      featured: false,
    });
    bumpEditor();
    setDialogOpen(true);
  };

  const openEdit = (post: any) => {
    setEditingPost(post);
    setSlugTouched(true);
    setForm({
      title: post.title,
      slug: post.slug,
      content: post.content || "<p></p>",
      featuredImage: post.featuredImage || "",
      category: post.category?._id || post.category,
      status: post.status,
      featured: Boolean(post.featured),
    });
    bumpEditor();
    setDialogOpen(true);
  };

  const buildPayload = () => {
    const payload: Record<string, unknown> = {
      title: form.title.trim(),
      slug: form.slug.trim() || slugifyTitle(form.title) || "post",
      content: form.content,
      category: form.category,
      status: form.status,
      featured: form.featured,
    };
    const img = form.featuredImage.trim();
    if (img) payload.featuredImage = img;
    return payload;
  };

  const handleSave = () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!form.content || form.content === "<p></p>" || form.content.replace(/<[^>]+>/g, "").trim() === "") {
      toast.error("Content is required");
      return;
    }
    if (!editingPost && (!form.category || !categories.some((c: any) => c._id === form.category))) {
      toast.error("Select a category. Create one under Categories if none exist.");
      return;
    }
    const payload = buildPayload();
    if (editingPost) {
      updateMutation.mutate({ id: editingPost._id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const handleFeaturedImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    setImageUploading(true);
    try {
      const body = await uploadFile(fd);
      const url = (body as any)?.data?.media?.url;
      if (!url) {
        toast.error("Upload succeeded but no image URL was returned");
        return;
      }
      setForm((prev) => ({ ...prev, featuredImage: url }));
      toast.success("Image uploaded");
    } catch {
      toast.error("Image upload failed");
    } finally {
      setImageUploading(false);
    }
  };

  const statusColors: any = {
    published: "bg-green-100 text-green-700 border-green-200",
    draft: "bg-gray-100 text-gray-700 border-gray-200",
    scheduled: "bg-blue-100 text-blue-700 border-blue-200",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold">Posts</h1>
          <p className="text-muted-foreground text-sm">{posts.length} total posts</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4 mr-1" />
          New Post
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead className="hidden md:table-cell">Category</TableHead>
                <TableHead className="hidden sm:table-cell">Author</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Views</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <TableRow key={i}>
                      <TableCell colSpan={6}>
                        <Skeleton className="h-10 w-full" />
                      </TableCell>
                    </TableRow>
                  ))
              ) : (
                posts.map((post: any) => (
                  <TableRow key={post._id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {post.featured && <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500 shrink-0" />}
                        <span className="font-medium line-clamp-2 text-sm">{post.title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{post.category?.name}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm">{post.author?.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs ${statusColors[post.status]}`}>
                        {post.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {post.views?.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(post)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setDeletingId(post._id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col gap-0 p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
            <DialogTitle>{editingPost ? "Edit Post" : "Create New Post"}</DialogTitle>
            <DialogDescription>
              {editingPost ? "Update the post details below." : "Fill in the details for the new post."}
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto px-6 py-2 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="post-title">Title</Label>
              <Input
                id="post-title"
                placeholder="Post title"
                value={form.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    title,
                    slug: slugTouched ? prev.slug : slugifyTitle(title),
                  }));
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="post-slug">Slug</Label>
              <Input
                id="post-slug"
                placeholder="post-slug"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setForm((prev) => ({ ...prev, slug: e.target.value }));
                }}
              />
            </div>
            <div className="space-y-2">
              <Label>Content</Label>
              <AdminPostRichEditor
                key={editorKey}
                value={form.content}
                onChange={(html) => setForm((prev) => ({ ...prev, content: html }))}
                placeholder="Write your article content here..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="featured-image">Featured image</Label>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  id="featured-image"
                  placeholder="https://…"
                  value={form.featuredImage}
                  onChange={(e) => setForm((prev) => ({ ...prev, featuredImage: e.target.value }))}
                />
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFeaturedImageUpload} />
                <Button
                  type="button"
                  variant="outline"
                  className="shrink-0"
                  disabled={imageUploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {imageUploading ? "Uploading…" : "Upload"}
                </Button>
              </div>
              {form.featuredImage ? (
                <img
                  src={form.featuredImage}
                  alt=""
                  className="mt-2 max-h-40 rounded-md border object-cover"
                />
              ) : null}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm((prev) => ({ ...prev, category: v }))}>
                  <SelectTrigger>
                    <SelectValue placeholder={categories.length ? "Select category" : "No categories yet"} />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c: any) => (
                      <SelectItem key={c._id} value={c._id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => setForm((prev) => ({ ...prev, status: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div className="space-y-0.5">
                <Label htmlFor="featured-post" className="text-base">
                  Featured Post
                </Label>
                <p className="text-xs text-muted-foreground">Highlight this story on the homepage.</p>
              </div>
              <Switch
                id="featured-post"
                checked={form.featured}
                onCheckedChange={(v) => setForm((prev) => ({ ...prev, featured: v }))}
              />
            </div>
          </div>
          <DialogFooter className="px-6 py-4 border-t bg-muted/30 shrink-0">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={createMutation.isPending || updateMutation.isPending}>
              {editingPost ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => deleteMutation.mutate(deletingId!)} disabled={deleteMutation.isPending}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
