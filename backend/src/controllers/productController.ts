import { Request, Response } from 'express';
import { Product } from '../models/Product';
import { Category } from '../models/Category';

export const productController = {
  /**
   * Get all products with filtering, search, sorting, and pagination
   */
  async getProducts(req: Request, res: Response): Promise<void> {
    try {
      const {
        category,
        brand,
        minPrice,
        maxPrice,
        purpose,
        sort = 'rating',
        search,
        page = 1,
        limit = 20,
      } = req.query;

      const query: any = {};

      if (category && category !== 'All') {
        query.category = { $regex: new RegExp(`^${category}$`, 'i') };
      }

      if (brand) {
        query.brand = { $regex: new RegExp(`^${brand}$`, 'i') };
      }

      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }

      if (purpose) {
        query.purpose = { $in: [new RegExp(String(purpose), 'i')] };
      }

      if (search) {
        query.$or = [
          { title: { $regex: String(search), $options: 'i' } },
          { brand: { $regex: String(search), $options: 'i' } },
          { description: { $regex: String(search), $options: 'i' } },
          { tags: { $in: [new RegExp(String(search), 'i')] } },
        ];
      }

      let sortOption: any = { rating: -1 };
      if (sort === 'price-low') sortOption = { price: 1 };
      else if (sort === 'price-high') sortOption = { price: -1 };
      else if (sort === 'newest') sortOption = { createdAt: -1 };
      else if (sort === 'rating') sortOption = { rating: -1, reviewCount: -1 };

      const skip = (Number(page) - 1) * Number(limit);
      const [products, total] = await Promise.all([
        Product.find(query).sort(sortOption).skip(skip).limit(Number(limit)),
        Product.countDocuments(query),
      ]);

      res.json({
        success: true,
        data: products.map((p) => ({
          id: p._id.toString(),
          title: p.title,
          brand: p.brand,
          category: p.category,
          price: p.price,
          originalPrice: p.originalPrice,
          rating: p.rating,
          reviewCount: p.reviewCount,
          stock: p.stock,
          images: p.images,
          description: p.description,
          purpose: p.purpose,
          specs: p.specs instanceof Map ? Object.fromEntries(p.specs) : p.specs,
          features: p.features,
          tags: p.tags,
        })),
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Get single product by ID
   */
  async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }

      res.json({
        success: true,
        data: {
          id: product._id.toString(),
          title: product.title,
          brand: product.brand,
          category: product.category,
          price: product.price,
          originalPrice: product.originalPrice,
          rating: product.rating,
          reviewCount: product.reviewCount,
          stock: product.stock,
          images: product.images,
          description: product.description,
          purpose: product.purpose,
          specs: product.specs instanceof Map ? Object.fromEntries(product.specs) : product.specs,
          features: product.features,
          tags: product.tags,
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Get similar products based on category, purpose, and specs
   */
  async getSimilarProducts(req: Request, res: Response): Promise<void> {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }

      const similar = await Product.find({
        _id: { $ne: product._id },
        $or: [
          { category: product.category },
          { purpose: { $in: product.purpose } },
          { brand: product.brand },
        ],
      })
        .limit(6)
        .sort({ rating: -1 });

      res.json({
        success: true,
        data: similar.map((p) => ({
          id: p._id.toString(),
          title: p.title,
          brand: p.brand,
          category: p.category,
          price: p.price,
          originalPrice: p.originalPrice,
          rating: p.rating,
          reviewCount: p.reviewCount,
          stock: p.stock,
          images: p.images,
          description: p.description,
          purpose: p.purpose,
          specs: p.specs instanceof Map ? Object.fromEntries(p.specs) : p.specs,
          features: p.features,
          tags: p.tags,
        })),
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Get product categories with item counts
   */
  async getCategories(_req: Request, res: Response): Promise<void> {
    try {
      const categories = await Category.find().sort({ name: 1 });
      res.json({
        success: true,
        data: categories,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
