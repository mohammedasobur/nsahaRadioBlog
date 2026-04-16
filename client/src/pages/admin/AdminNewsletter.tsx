import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSubscribers, getCampaigns, createCampaign, sendCampaign } from "@/api/newsletter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminNewsletter() {
  const queryClient = useQueryClient();

  const { data: subsRes, isLoading: subsLoading } = useQuery({
    queryKey: ["subscribers"],
    queryFn: () => getSubscribers({}),
  });

  const { data: campaignsRes, isLoading: campaignsLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: getCampaigns,
  });

  const subscribers = Array.isArray(subsRes?.data) ? subsRes.data : [];
  const campaigns = Array.isArray(campaignsRes?.data) ? campaignsRes.data : [];

  const sendMutation = useMutation({
    mutationFn: sendCampaign,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      toast.success("Campaign sent successfully");
    },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Newsletter</h1>

      <Tabs defaultValue="subscribers">
        <TabsList><TabsTrigger value="subscribers">Subscribers</TabsTrigger><TabsTrigger value="campaigns">Campaigns</TabsTrigger></TabsList>

        <TabsContent value="subscribers">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow><TableHead>Email</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                  {subsLoading ? (
                    <TableRow><TableCell colSpan={3}><Skeleton className="h-10 w-full" /></TableCell></TableRow>
                  ) : (
                    subscribers.map((s: any) => (
                      <TableRow key={s._id}><TableCell>{s.email}</TableCell><TableCell>{s.status}</TableCell><TableCell>{new Date(s.subscribedAt).toLocaleDateString()}</TableCell></TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow><TableHead>Subject</TableHead><TableHead>Status</TableHead><TableHead>Sent At</TableHead><TableHead className="text-right">Actions</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                  {campaignsLoading ? (
                    <TableRow><TableCell colSpan={4}><Skeleton className="h-10 w-full" /></TableCell></TableRow>
                  ) : (
                    campaigns.map((c: any) => (
                      <TableRow key={c._id}>
                        <TableCell>{c.subject}</TableCell>
                        <TableCell>{c.status}</TableCell>
                        <TableCell>{c.sentAt ? new Date(c.sentAt).toLocaleString() : "-"}</TableCell>
                        <TableCell className="text-right">
                          {c.status === "draft" && (
                            <Button size="sm" onClick={() => sendMutation.mutate(c._id)} disabled={sendMutation.isPending}>Send</Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
