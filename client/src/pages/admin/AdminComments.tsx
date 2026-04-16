import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllComments, updateCommentStatus, deleteComment } from "@/api/comments";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = {
  approved: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  spam: "bg-red-100 text-red-800",
};

export default function AdminComments() {
  const queryClient = useQueryClient();
  const { data: res, isLoading } = useQuery({
    queryKey: ["adminComments"],
    queryFn: () => getAllComments({}),
  });

  const comments = Array.isArray(res?.data) ? res.data : [];

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => updateCommentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminComments"] });
      toast.success("Comment status updated");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminComments"] });
      toast.success("Comment deleted");
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold">Comments</h1>
        <p className="text-muted-foreground text-sm">{comments.length} total comments</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Author</TableHead>
                <TableHead>Comment</TableHead>
                <TableHead className="hidden sm:table-cell">Post</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i}><TableCell colSpan={5}><Skeleton className="h-10 w-full" /></TableCell></TableRow>
                ))
              ) : (
                comments.map((comment: any) => (
                  <TableRow key={comment._id}>
                    <TableCell className="font-medium text-sm">{comment.author?.name || comment.guestName}</TableCell>
                    <TableCell className="text-sm max-w-[200px] truncate">{comment.content}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground max-w-[150px] truncate">{comment.post?.title}</TableCell>
                    <TableCell><Badge variant="outline" className={`text-xs ${statusColors[comment.status]}`}>{comment.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {comment.status === "pending" && (
                          <>
                            <Button variant="ghost" size="icon" onClick={() => statusMutation.mutate({ id: comment._id, status: "approved" })} title="Approve"><Check className="h-4 w-4 text-green-600" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => statusMutation.mutate({ id: comment._id, status: "spam" })} title="Spam"><X className="h-4 w-4 text-orange-600" /></Button>
                          </>
                        )}
                        <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(comment._id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
