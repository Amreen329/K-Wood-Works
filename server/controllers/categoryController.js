import Category from '../models/Category.js';
import { processUploadedFiles, getFileUrl } from '../middleware/upload.js';

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ order: 1, name: 1 });
    res.json(
      categories.map((c) => {
        const doc = c.toObject();
        if (doc.image && !doc.image.startsWith('http')) {
          doc.image = getFileUrl(doc.image, req);
        }
        return doc;
      })
    );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) {
      const [url] = await processUploadedFiles([req.file], req);
      body.image = url;
    }
    const category = await Category.create(body);
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) {
      const [url] = await processUploadedFiles([req.file], req);
      body.image = url;
    }
    const category = await Category.findByIdAndUpdate(req.params.id, body, { new: true });
    if (!category) return res.status(404).json({ message: 'Not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
