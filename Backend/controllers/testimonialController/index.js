const Testimonial = require('../../models/Testimonial');

exports.createOrUpdateTestimonial = async (req, res) => {
  try {
    const { rating, description } = req.body;
    const userId = req.user._id;

    const existing = await Testimonial.findOne({ userId });

    if (existing) {
      existing.rating = rating;
      existing.description = description;
      await existing.save();
      return res.status(200).json({ message: 'Testimonial updated', testimonial: existing });
    }

    const newTestimonial = await Testimonial.create({ userId, rating, description });
    res.status(201).json({ message: 'Testimonial created', testimonial: newTestimonial });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error });
  }
};

exports.getRandomTestimonials = async (req, res) => {
    try {
      const testimonials = await Testimonial.aggregate([{ $sample: { size: 10 } }]);
  
      const populatedTestimonials = await Testimonial.populate(testimonials, {
        path: 'userId',
        select: 'name email profilePicture'
      });
  
      const result = populatedTestimonials.map(t => ({
        _id: t._id,
        rating: t.rating,
        description: t.description,
        createdAt: t.createdAt,
        user: {
          _id: t.userId._id,
          name: t.userId.name,
          email: t.userId.email,
          profilePicture: t.userId.profilePicture,
        }
      }));
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch testimonials', error });
    }
  };