const mongoose = require('mongoose')
const express = require('express')
const blogsRouter = require('./routes/blogs')
const blogRouter = require('./routes/blog')
const imageRouter = require('./routes/images')
const cors = require('cors')
require('dotenv').config()

const app = express()
const port = 4040

app.use(express.json())
app.use(
  cors({
    origin: '*',
    optionsSuccessStatus: 200,
  })
)
app.use('/blogs', blogsRouter)
app.use('/blog', blogRouter)
app.use('/image', imageRouter)

if (require.main === module) {
  mongoose.connect(process.env.BLOGDB_CONNECTION_URL)
    .then(() => app.listen(port, () => console.log(`Listening on ${port}`)))
    .catch(() => {
      console.error('Could not connect to MongoDB')
      process.exitCode = 1
    })
}
module.exports = app
