import express from 'express'
import { readFile } from 'node:fs/promises'

const app = express()
const postsFile = new URL('./posts.json', import.meta.url)

async function getPosts() {
  return JSON.parse(await readFile(postsFile, 'utf8'))
}

app.get('/api/posts', async (_request, response) => {
  try {
    response.json(await getPosts())
  } catch {
    response.status(500).json({ message: 'Could not load posts.' })
  }
})

app.get('/api/posts/:id', async (request, response) => {
  try {
    const posts = await getPosts()
    const post = posts.find((item) => item.id === Number(request.params.id))
    if (!post) return response.status(404).json({ message: 'Post not found.' })
    response.json(post)
  } catch {
    response.status(500).json({ message: 'Could not load post.' })
  }
})

app.listen(3001, () => console.log('API running at http://localhost:3001'))
