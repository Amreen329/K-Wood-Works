import Project from '../models/Project.js';
import { processUploadedFiles, getFileUrl } from '../middleware/upload.js';

const mapProject = (p, req) => {
  const doc = p.toObject ? p.toObject() : p;
  const mapUrl = (u) => (u?.startsWith('http') ? u : u ? getFileUrl(u, req) : u);
  return {
    ...doc,
    images: (doc.images || []).map(mapUrl),
    videos: (doc.videos || []).map(mapUrl),
    beforeImage: mapUrl(doc.beforeImage),
    afterImage: mapUrl(doc.afterImage),
  };
};

export const getProjects = async (req, res) => {
  try {
    const { category, search, featured, limit } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = new RegExp(category, 'i');
    if (featured === 'true') filter.featured = true;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { material: new RegExp(search, 'i') },
      ];
    }
    let query = Project.find(filter).sort({ createdAt: -1 });
    if (limit) query = query.limit(parseInt(limit, 10));
    const projects = await query;
    res.json(projects.map((p) => mapProject(p, req)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    project.views += 1;
    await project.save();
    res.json(mapProject(project, req));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProjectBySlug = async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    project.views += 1;
    await project.save();
    res.json(mapProject(project, req));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSimilarProjects = async (req, res) => {
  try {
    const current = await Project.findById(req.params.id);
    if (!current) return res.status(404).json({ message: 'Not found' });
    const similar = await Project.find({
      _id: { $ne: current._id },
      category: current.category,
    })
      .limit(4)
      .sort({ createdAt: -1 });
    res.json(similar.map((p) => mapProject(p, req)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.files?.length) {
      const urls = await processUploadedFiles(req.files, req);
      const images = urls.filter((_, i) => !req.files[i].mimetype.startsWith('video'));
      const videos = urls.filter((_, i) => req.files[i].mimetype.startsWith('video'));
      body.images = [...(body.images ? JSON.parse(body.images) : []), ...images];
      body.videos = [...(body.videos ? JSON.parse(body.videos) : []), ...videos];
    }
    if (typeof body.images === 'string') body.images = JSON.parse(body.images || '[]');
    if (typeof body.videos === 'string') body.videos = JSON.parse(body.videos || '[]');
    if (body.featured === 'true' || body.featured === true) body.featured = true;
    const project = await Project.create(body);
    res.status(201).json(mapProject(project, req));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.files?.length) {
      const urls = await processUploadedFiles(req.files, req);
      const newImages = urls.filter((_, i) => !req.files[i].mimetype.startsWith('video'));
      const newVideos = urls.filter((_, i) => req.files[i].mimetype.startsWith('video'));
      const existing = await Project.findById(req.params.id);
      body.images = [...(existing?.images || []), ...newImages];
      body.videos = [...(existing?.videos || []), ...newVideos];
    }
    if (typeof body.images === 'string') body.images = JSON.parse(body.images);
    if (typeof body.videos === 'string') body.videos = JSON.parse(body.videos);
    const project = await Project.findByIdAndUpdate(req.params.id, body, {
      new: true,
      runValidators: true,
    });
    if (!project) return res.status(404).json({ message: 'Not found' });
    res.json(mapProject(project, req));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
