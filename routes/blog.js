const router = require('express').Router()
const fs = require('fs')
const Blog = require('../model/blog')
const multer = require('multer')
const { randomUUID } = require('node:crypto')
const path = require('node:path')
const types = new Map([['image/png', '.png'], ['image/jpeg', '.jpg'], ['image/webp', '.webp']])
const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(__dirname, '../images'),
    filename(req, file, cb) {
      cb(null, randomUUID() + types.get(file.mimetype))
    },
  }),
  fileFilter(req, file, cb) {
    cb(null, types.has(file.mimetype))
  },
  limits: { fileSize: 5 * 1024 * 1024 },
})

router.post('/add', upload.array('images', 5), async (req, res) => {
  const images = req.files?.map(file => file.filename) || []
  try {
    const blog = new Blog({
      title: req.body.title,
      discription: req.body.description,
      date: new Date().toLocaleString(),
      markdown: req.body.markdown,
      genre: req.body.genre,
      images
    })
    await Blog.create(blog)
    res.status(200).end()
  } catch (err) {
    res.sendStatus(500)
  }
})
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id
    const blog = await Blog.find({ _id: id })
    res.status(200).json(blog)
  } catch (err) {
    res.sendStatus(500)
  }
})
router.delete('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id
    const blog = await Blog.findByIdAndDelete(id)
    if (!blog) return res.sendStatus(404)
    for (const image of blog.images) {
      if (path.basename(image) !== image || image === '..') continue
      fs.unlink(path.join(__dirname, '../images', image), () => {})
    }
    res.status(200).end()
  } catch (err) {
    res.sendStatus(500)
  }
})
router.put('/update/:id', async (req, res) => {
  try {
    const id = req.params.id
    const updates = {}
    for (const field of ['title', 'discription', 'genre', 'markdown']) {
      if (Object.hasOwn(req.body, field)) updates[field] = req.body[field]
    }
    if (typeof req.body.description === 'string') updates.discription = req.body.description
    const blog = await Blog.findByIdAndUpdate(id, { $set: updates }, { runValidators: true })
    if (!blog) return res.sendStatus(404)
    res.status(200).end()
  } catch (err) {
    res.sendStatus(500)
  }
})
module.exports = router
