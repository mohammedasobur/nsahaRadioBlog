import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getDashboardStats, getTrafficData } from "@/api/analytics";
import { FileText, Eye, Users, MessageSquare, TrendingUp } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboard() {
  const { data: statsRes, isLoading: statsLoading } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: getDashboardStats,
  });

  const { data: trafficRes, isLoading: trafficLoading } = useQuery({
    queryKey: ["trafficData"],
    queryFn: () => getTrafficData(7),
  });

  const stats = statsRes?.data || {
    totalPosts: 0,
    totalViews: 0,
    totalUsers: 0,
    totalComments: 0,
  };

  // ✅ dataKey is now 'day' for x-axis — matches the filled array shape
  const trafficData: { day: string; views: number; posts: number }[] =
    Array.isArray(trafficRes?.data) ? trafficRes.data : [];

  const statCards = [
    {
      title: "Total Posts",
      value: stats.totalPosts.toLocaleString(),
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Total Views",
      value: stats.totalViews.toLocaleString(),
      icon: Eye,
      color: "text-green-600",
    },
    {
      title: "Total Users",
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Comments",
      value: stats.totalComments.toLocaleString(),
      icon: MessageSquare,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Welcome back! Here's an overview of your site.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/posts">+ New Post</Link>
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsLoading
          ? Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)
          : statCards.map((stat) => (
              <Card key={stat.title}>
                <CardContent className="p-4 flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color} opacity-80`} />
                </CardContent>
              </Card>
            ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Traffic Overview (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            {trafficLoading ? (
              <Skeleton className="h-[280px] w-full" />
            ) : trafficData.length === 0 ? (
              <div className="h-[280px] flex items-center justify-center text-muted-foreground text-sm">
                No traffic data yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={trafficData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  {/* ✅ dataKey='day' matches the shape returned by the controller */}
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value: number) => [value.toLocaleString(), "Views"]}
                    labelFormatter={(label) => `Day: ${label}`}
                  />
                  {/* ✅ Only one <Bar> — no more double bars */}
                  <Bar
                    dataKey="views"
                    fill="hsl(358, 82%, 51%)"
                    radius={[4, 4, 0, 0]}
                    name="Views"
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/admin/posts">Manage Posts</Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/admin/categories">Manage Categories</Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/admin/comments">Moderate Comments</Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/admin/media">Media Library</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}