import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllAds, createAd, updateAd, deleteAd } from "@/api/ads";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = { active: "bg-green-100 text-green-800", paused: "bg-yellow-100 text-yellow-800", expired: "bg-gray-100 text-gray-600" };

export default function AdminAds() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: "", code: "", position: "sidebar", status: "active", startDate: "", endDate: "" });

  const queryClient = useQueryClient();

  const { data: res, isLoading } = useQuery({
    queryKey: ["adminAds"],
    queryFn: getAllAds,
  });

  const ads = Array.isArray(res?.data) ? res.data : [];

  const createMutation = useMutation({
    mutationFn: createAd,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminAds"] });
      toast.success("Ad created");
      setDialogOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => updateAd(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminAds"] });
      toast.success("Ad updated");
      setDialogOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAd,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminAds"] });
      toast.success("Ad deleted");
    },
  });

  const handleSave = () => {
    if (editing) {
      updateMutation.mutate({ id: editing._id, data: form });
    } else {
      createMutation.mutate(form);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-heading font-bold">Advertisements</h1><p className="text-muted-foreground text-sm">{ads.length} ads</p></div>
        <Button onClick={() => { setEditing(null); setForm({ name: "", code: "", position: "sidebar", status: "active", startDate: "", endDate: "" }); setDialogOpen(true); }}><Plus className="h-4 w-4 mr-1" />New Ad</Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Impressions</TableHead>
                <TableHead className="hidden sm:table-cell">Clicks</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => <TableRow key={i}><TableCell colSpan={6}><Skeleton className="h-10 w-full" /></TableCell></TableRow>)
              ) : (
                ads.map((ad: any) => (
                  <TableRow key={ad._id}>
                    <TableCell className="font-medium text-sm">{ad.name}</TableCell>
                    <TableCell className="capitalize text-sm">{ad.position}</TableCell>
                    <TableCell><Badge variant="outline" className={`text-xs capitalize ${statusColors[ad.status]}`}>{ad.status}</Badge></TableCell>
                    <TableCell className="hidden sm:table-cell text-sm">{ad.impressions}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm">{ad.clicks}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => { setEditing(ad); setForm({ name: ad.name, code: ad.code, position: ad.position, status: ad.status, startDate: ad.startDate.split('T')[0], endDate: ad.endDate.split('T')[0] }); setDialogOpen(true); }}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(ad._id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? "Edit Ad" : "Create Ad"}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Code (HTML/JS)</Label><Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Position</Label><Select value={form.position} onValueChange={(v) => setForm({ ...form, position: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="header">Header</SelectItem><SelectItem value="sidebar">Sidebar</SelectItem><SelectItem value="inline">Inline</SelectItem><SelectItem value="footer">Footer</SelectItem></SelectContent></Select></div>
              <div><Label>Status</Label><Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="active">Active</SelectItem><SelectItem value="paused">Paused</SelectItem></SelectContent></Select></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Start Date</Label><Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
              <div><Label>End Date</Label><Input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button onClick={handleSave}>Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
