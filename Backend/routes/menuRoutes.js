const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const multer = require('multer');
const auth = require('../middleware/auth');
const Menu = require('../models/Menu');
const { getAllMenus, createMenu, updateMenu, deleteMenu } = require('../controllers/menuController');

// Foto disimpan di memori lalu ke MongoDB (Vercel tidak bisa menulis ke folder uploads)
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024 } });

const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Format ID Menu tidak valid atau rusak.' });
  }
  next();
};

const staf = auth('Owner', 'Barista', 'Stoker');

router.get('/', getAllMenus);

router.get('/:id/image', validateObjectId, async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id).select('+image +imageType');
    if (!menu || !menu.image) return res.status(404).end();
    res.set('Content-Type', menu.imageType);
    res.send(menu.image);
  } catch (error) {
    res.status(500).end();
  }
});

router.post('/', staf, upload.single('image'), createMenu);
router.put('/:id', staf, validateObjectId, upload.single('image'), updateMenu);
router.delete('/:id', staf, validateObjectId, deleteMenu);

module.exports = router;
