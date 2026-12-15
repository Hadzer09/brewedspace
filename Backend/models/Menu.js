const mongoose = require('mongoose');

const MenuSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  desc: { type: String, default: '' },
  price: { type: Number, required: true },
  img: { type: String, default: '' },
  image: { type: Buffer, select: false },
  imageType: { type: String, select: false },
  category: { type: String, default: 'General' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Menu', MenuSchema);
