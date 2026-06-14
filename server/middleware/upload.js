import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(__dirname, '../uploads');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const fileFilter = (_req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif|mp4|webm|mov/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype.split('/')[1] || '');
  if (ext || mime) cb(null, true);
  else cb(new Error('Only images and videos are allowed'), false);
};

export const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter,
});

export const getFileUrl = (filename, req) => {
  if (!filename) return '';
  if (filename.startsWith('http')) return filename;
  const base = `${req.protocol}://${req.get('host')}`;
  return `${base}/uploads/${filename}`;
};

export const processUploadedFiles = async (files, req) => {
  if (!files?.length) return [];
  if (isCloudinaryConfigured()) {
    try {
      const { cloudinary } = await import('../config/cloudinary.js');
      const urls = [];
      for (const file of files) {
        const resourceType = file.mimetype.startsWith('video') ? 'video' : 'image';
        const result = await cloudinary.uploader.upload(file.path, {
          folder: 'carpentry-portfolio',
          resource_type: resourceType,
        });
        urls.push(result.secure_url);
      }
      return urls;
    } catch (err) {
      console.error('Cloudinary upload failed, using local URLs', err.message);
    }
  }
  return files.map((f) => getFileUrl(f.filename, req));
};
