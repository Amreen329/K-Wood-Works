import Project from '../models/Project.js';
import ContactEnquiry from '../models/ContactEnquiry.js';
import Testimonial from '../models/Testimonial.js';
import Category from '../models/Category.js';

export const getDashboardStats = async (_req, res) => {
  try {
    const [projectCount, enquiryCount, testimonialCount, categoryCount, recentEnquiries, topProjects] =
      await Promise.all([
        Project.countDocuments(),
        ContactEnquiry.countDocuments(),
        Testimonial.countDocuments(),
        Category.countDocuments(),
        ContactEnquiry.find().sort({ createdAt: -1 }).limit(5),
        Project.find().sort({ views: -1 }).limit(5).select('title views category'),
      ]);

    const newEnquiries = await ContactEnquiry.countDocuments({ status: 'new' });

    res.json({
      projectCount,
      enquiryCount,
      newEnquiries,
      testimonialCount,
      categoryCount,
      recentEnquiries,
      topProjects,
      stats: {
        yearsExperience: 18,
        projectsCompleted: projectCount || 250,
        happyCustomers: testimonialCount * 40 || 500,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
