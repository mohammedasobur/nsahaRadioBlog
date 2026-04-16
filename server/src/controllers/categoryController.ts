import { Request, Response } from 'express';
import Category from '../models/Category';
import Post from '../models/Post';

export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const categories = await Category.find().sort('name');

    // ✅ Compute live postCount for each category so it's always accurate
    const withCounts = await Promise.all(
      categories.map(async (cat: any) => {
        const postCount = await Post.countDocuments({
          category: cat._id,
          status: 'published',
        });
        return { ...cat.toObject(), postCount };
      })
    );

    res.json({ status: 'success', data: withCounts });
  } catch (err) {
    console.error('[getAllCategories]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch categories' });
  }
};

export const getCategoryBySlug = async (req: Request, res: Response) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });

    if (!category) {
      return res.status(404).json({ status: 'fail', message: 'Category not found' });
    }

    const posts = await Post.find({ category: category._id, status: 'published' })
      .sort('-createdAt')
      .limit(48)
      .populate('author category');

    res.json({ status: 'success', data: { category, posts } });
  } catch (err) {
    console.error('[getCategoryBySlug]', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch category' });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ status: 'success', data: category });
  } catch (err: any) {
    console.error('[createCategory]', err);
    // Handle duplicate name/slug
    if (err.code === 11000) {
      return res.status(400).json({ status: 'fail', message: 'A category with that name already exists' });
    }
    res.status(500).json({ status: 'error', message: 'Failed to create category' });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!category) {
      return res.status(404).json({ status: 'fail', message: 'Category not found' });
    }
    res.json({ status: 'success', data: category });
  } catch (err) {
    console.error('[updateCategory]', err);
    res.status(500).json({ status: 'error', message: 'Failed to update category' });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ status: 'fail', message: 'Category not found' });
    }

    // ✅ Prevent deleting a category that still has posts
    const postCount = await Post.countDocuments({ category: req.params.id });
    if (postCount > 0) {
      return res.status(400).json({
        status: 'fail',
        message: `Cannot delete — ${postCount} post(s) still use this category`,
      });
    }

    await Category.findByIdAndDelete(req.params.id);
    res.status(204).json(null);
  } catch (err) {
    console.error('[deleteCategory]', err);
    res.status(500).json({ status: 'error', message: 'Failed to delete category' });
  }
};