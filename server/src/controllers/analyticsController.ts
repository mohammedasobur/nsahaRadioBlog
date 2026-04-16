import { Request, Response } from 'express';
import Post from '../models/Post';
import User from '../models/User';
import Comment from '../models/Comment';

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const [totalPosts, totalUsers, totalComments, viewsAgg] = await Promise.all([
      Post.countDocuments(),
      User.countDocuments(),
      Comment.countDocuments({ status: 'approved' }),
      // ✅ Sum all views across every post
      Post.aggregate([
        { $group: { _id: null, total: { $sum: '$views' } } }
      ]),
    ]);

    const totalViews = viewsAgg[0]?.total ?? 0;

    res.json({
      status: 'success',
      data: { totalPosts, totalUsers, totalComments, totalViews },
    });
  } catch (err) {
    console.error('[getDashboardStats]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch stats' });
  }
};

export const getTrafficData = async (req: Request, res: Response) => {
  try {
    const period = Math.min(Number(req.query.period) || 7, 30);

    const since = new Date();
    since.setDate(since.getDate() - period);
    since.setHours(0, 0, 0, 0);

    // ✅ Group post view counts by day they were created
    // For real per-day traffic you'd need a PageView model —
    // this uses post createdAt as a practical proxy that works
    // with your existing data and produces correct bar chart data
    const raw = await Post.aggregate([
      { $match: { createdAt: { $gte: since } } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          views: { $sum: '$views' },
          posts: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // ✅ Fill in missing days with 0 so the chart has a bar for every day
    const filled: { day: string; views: number; posts: number }[] = [];
    for (let i = period - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10); // YYYY-MM-DD
      const label = d.toLocaleDateString('en-US', { weekday: 'short' }); // Mon, Tue…
      const found = raw.find((r) => r._id === key);
      filled.push({
        day: label,
        views: found?.views ?? 0,
        posts: found?.posts ?? 0,
      });
    }

    res.json({ status: 'success', data: filled });
  } catch (err) {
    console.error('[getTrafficData]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch traffic data' });
  }
};