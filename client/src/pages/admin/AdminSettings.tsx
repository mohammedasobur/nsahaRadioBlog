import { useQuery, useMutation } from "@tanstack/react-query";
import { getAdminSettings, updateSettings } from "@/api/settings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export default function AdminSettings() {
  const { data: res, isLoading } = useQuery({
    queryKey: ["adminSettings"],
    queryFn: getAdminSettings,
  });

  const [form, setForm] = useState<any>(null);

  useEffect(() => {
    if (res?.data) {
      setForm(res.data);
    }
  }, [res]);

  const mutation = useMutation({
    mutationFn: updateSettings,
    onSuccess: () => {
      toast.success("Settings updated");
    },
  });

  if (isLoading || !form) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <Tabs defaultValue="general">
        <TabsList className="mb-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div><Label>Site Title</Label><Input value={form.siteTitle} onChange={(e) => setForm({ ...form, siteTitle: e.target.value })} /></div>
              <div><Label>Tagline</Label><Input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Timezone</Label><Input value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })} /></div>
                <div>
                  <Label>Homepage Layout</Label>
                  <Select value={form.homepageLayout} onValueChange={(v) => setForm({ ...form, homepageLayout: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="style1">Style 1</SelectItem>
                      <SelectItem value="style2">Style 2</SelectItem>
                      <SelectItem value="style3">Style 3</SelectItem>
                      <SelectItem value="style4">Style 4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>Save General</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seo">
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div><Label>Global Meta Title</Label><Input value={form.seo?.globalMetaTitle} onChange={(e) => setForm({ ...form, seo: { ...form.seo, globalMetaTitle: e.target.value } })} /></div>
              <div><Label>Global Meta Description</Label><Textarea value={form.seo?.globalMetaDescription} onChange={(e) => setForm({ ...form, seo: { ...form.seo, globalMetaDescription: e.target.value } })} /></div>
              <Button onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>Save SEO</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social">
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div><Label>Facebook</Label><Input value={form.social?.facebook} onChange={(e) => setForm({ ...form, social: { ...form.social, facebook: e.target.value } })} /></div>
              <div><Label>Twitter</Label><Input value={form.social?.twitter} onChange={(e) => setForm({ ...form, social: { ...form.social, twitter: e.target.value } })} /></div>
              <div><Label>Instagram</Label><Input value={form.social?.instagram} onChange={(e) => setForm({ ...form, social: { ...form.social, instagram: e.target.value } })} /></div>
              <Button onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>Save Social</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
