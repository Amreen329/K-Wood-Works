import Testimonial from '../models/Testimonial.js';
import { processUploadedFiles, getFileUrl } from '../middleware/upload.js';

const mapTestimonial = (t, req) => {
  const doc = t.toObject ? t.toObject() : t;
  if (doc.image && !doc.image.startsWith('http')) {
    doc.image = getFileUrl(doc.image, req);
  }
  return doc;
};

export const getTestimonials = async (req, res) => {
  try {
    const filter = req.query.featured === 'true' ? { featured: true } : {};
    const items = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json(items.map((t) => mapTestimonial(t, req)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createTestimonial = async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) {
      const [url] = await processUploadedFiles([req.file], req);
      body.image = url;
    }
    const item = await Testimonial.create(body);
    res.status(201).json(mapTestimonial(item, req));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateTestimonial = async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) {
      const [url] = await processUploadedFiles([req.file], req);
      body.image = url;
    }
    const item = await Testimonial.findByIdAndUpdate(req.params.id, body, { new: true });
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(mapTestimonial(item, req));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteTestimonial = async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
