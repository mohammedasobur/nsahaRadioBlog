import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMedia, uploadFile, deleteMedia } from "@/api/media";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Upload, Trash2, Search, Image, FileText, Video } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

const typeIcons: any = { image: Image, document: FileText, video: Video };

export default function AdminMedia() {
  const [search, setSearch] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const queryClient = useQueryClient();

  const { data: res, isLoading } = useQuery({
    queryKey: ["media", search],
    queryFn: () => getMedia({ search }),
  });

  const media = Array.isArray(res?.data) ? res.data : [];

  const uploadMutation = useMutation({
    mutationFn: (formData: FormData) => uploadFile(formData, setProgress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["media"] });
      toast.success("File uploaded successfully");
      setUploadOpen(false);
      setUploading(false);
      setProgress(0);
    },
    onError: () => {
      toast.error("Upload failed");
      setUploading(false);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deleteMedia,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["media"] });
      toast.success("File deleted");
      setDeleteOpen(false);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      setUploading(true);
      uploadMutation.mutate(formData);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold">Media Library</h1>
          <p className="text-muted-foreground text-sm">{media.length} files</p>
        </div>
        <Button onClick={() => setUploadOpen(true)}><Upload className="h-4 w-4 mr-1" />Upload</Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search files..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {isLoading ? (
          Array(10).fill(0).map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-lg" />)
        ) : (
          media.map((item: any) => {
            const Icon = typeIcons[item.type] || FileText;
            return (
              <Card key={item._id} className="group overflow-hidden">
                <div className="aspect-square bg-muted relative flex items-center justify-center overflow-hidden">
                  {item.type === "image" ? (
                    <img src={item.url} alt={item.alt} className="w-full h-full object-cover" />
                  ) : (
                    <Icon className="h-12 w-12 text-muted-foreground" />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => { setDeletingId(item._id); setDeleteOpen(true); }}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-2">
                  <p className="text-xs font-medium truncate">{item.filename}</p>
                  <p className="text-xs text-muted-foreground">{(item.size / 1024 / 1024).toFixed(1)} MB</p>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Upload File</DialogTitle></DialogHeader>
          <div className="border-2 border-dashed rounded-lg p-8 text-center relative">
            {uploading ? (
              <div className="space-y-4">
                <p>Uploading... {progress}%</p>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : (
              <>
                <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground mb-2">Click to select a file</p>
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="max-w-sm"><DialogHeader><DialogTitle>Delete File</DialogTitle></DialogHeader><DialogFooter><Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button><Button variant="destructive" onClick={() => deleteMutation.mutate(deletingId!)} disabled={deleteMutation.isPending}>Delete</Button></DialogFooter></DialogContent>
      </Dialog>
    </div>
  );
}
