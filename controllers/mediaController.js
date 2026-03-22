const Media = require('../models/Media');
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

exports.uploadMedia = async (req, res) => {
  try {
    const { type, url, public_id } = req.body;
    
    // In actual production with real file upload, we'd handle multer and cloudinary here
    // But since the frontend will handle those, we'll store the results here
    
    const newMedia = new Media({
      userId: req.user,
      type,
      url,
      public_id
    });

    const savedMedia = await newMedia.save();
    res.json(savedMedia);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMedia = async (req, res) => {
  try {
    const query = { userId: req.user };
    if (req.query.type) query.type = req.query.type;

    const media = await Media.find(query).sort({ createdAt: -1 });
    res.json(media);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteMedia = async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) return res.status(404).json({ message: 'Media not found' });

    // Check ownership
    if (media.userId.toString() !== req.user) return res.status(401).json({ message: 'Unauthorized' });

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(media.public_id);

    // Delete from DB
    await Media.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Media deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
