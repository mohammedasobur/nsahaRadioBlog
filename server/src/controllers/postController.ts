import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Post from '../models/Post';

const isValidObjectId = (v: unknown) =>
  typeof v === 'string' && mongoose.isValidObjectId(v);

const generateExcerpt = (html: string) => {
  const text = html.replace(/<[^>]+>/g, '');
  return text.substring(0, 150) + (text.length > 150 ? '...' : '');
};

export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const { search, status } = req.query;
    const filter: any = {};
    if (status && status !== 'all') filter.status = status;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const posts = await Post.find(filter)
      .populate('category author tags')
      .sort('-createdAt');

    const updated = posts.map((p: any) => {
      if (!p.excerpt && p.content) {
        p.excerpt = generateExcerpt(p.content);
      }
      return p;
    });

    res.json({ status: 'success', data: updated });
  } catch (err) {
    console.error('[getAllPosts]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch posts' });
  }
};

export const getPostBySlug = async (req: Request, res: Response) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug })
      .populate('category author tags');

    if (!post) {
      return res.status(404).json({ status: 'fail', message: 'Post not found' });
    }

    // Increment views
    await Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } });

    res.json({ status: 'success', data: post });
  } catch (err) {
    console.error('[getPostBySlug]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch post' });
  }
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const { category, ...rest } = req.body;

    if (!isValidObjectId(category)) {
      return res.status(400).json({ status: 'fail', message: 'A valid category is required' });
    }

    const excerpt = rest.excerpt || generateExcerpt(rest.content || '');

    const post = await Post.create({
      ...rest,
      excerpt,
      category,
      author: (req as any).user.id,
    });

    res.status(201).json({ status: 'success', data: post });
  } catch (err) {
    console.error('[createPost]', err);
    res.status(500).json({ status: 'error', message: 'Failed to create post' });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const body = { ...req.body };

    if ('category' in body && (body.category === '' || body.category == null)) {
      delete body.category;
    }
    if ('category' in body && !isValidObjectId(body.category)) {
      return res.status(400).json({ status: 'fail', message: 'Invalid category id' });
    }
    if (body.content && !body.excerpt) {
      body.excerpt = generateExcerpt(body.content);
    }

    const post = await Post.findByIdAndUpdate(req.params.id, body, { new: true })
      .populate('category author');

    if (!post) {
      return res.status(404).json({ status: 'fail', message: 'Post not found' });
    }

    res.json({ status: 'success', data: post });
  } catch (err) {
    console.error('[updatePost]', err);
    res.status(500).json({ status: 'error', message: 'Failed to update post' });
  }
};

export const updatePostStatus = async (req: Request, res: Response) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!post) {
      return res.status(404).json({ status: 'fail', message: 'Post not found' });
    }
    res.json({ status: 'success', data: post });
  } catch (err) {
    console.error('[updatePostStatus]', err);
    res.status(500).json({ status: 'error', message: 'Failed to update status' });
  }
};

export const toggleFeatured = async (req: Request, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ status: 'fail', message: 'Post not found' });
    }
    post.featured = !post.featured;
    await post.save();
    res.json({ status: 'success', data: post });
  } catch (err) {
    console.error('[toggleFeatured]', err);
    res.status(500).json({ status: 'error', message: 'Failed to toggle featured' });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ status: 'fail', message: 'Post not found' });
    }
    res.status(204).json(null);
  } catch (err) {
    console.error('[deletePost]', err);
    res.status(500).json({ status: 'error', message: 'Failed to delete post' });
  }
};

// ✅ THE ORIGINAL CRASH — now fully guarded
export const getRelatedPosts = async (req: Request, res: Response) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug });

    // ✅ Null guard — slug not found, return empty array safely
    if (!post) {
      return res.status(200).json({ status: 'success', data: [] });
    }

    const related = await Post.find({
      category: post.category,
      _id: { $ne: post._id },
      status: 'published',
    })
      .limit(4)
      .populate('category author');

    res.json({ status: 'success', data: related });
  } catch (err) {
    console.error('[getRelatedPosts]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch related posts' });
  }
};

export const getBreakingNews = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find({ status: 'published' })
      .sort('-createdAt')
      .limit(5)
      .populate('category');
    res.json({ status: 'success', data: posts });
  } catch (err) {
    console.error('[getBreakingNews]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch breaking news' });
  }
};