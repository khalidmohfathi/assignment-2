import axios from 'axios'
import type { Post } from '../types/post'

const api = axios.create({ baseURL: '/api' })

export async function getPosts(): Promise<Post[]> {
  const response = await api.get<Post[]>('/posts')
  return response.data
}

export async function getPost(id: string): Promise<Post> {
  const response = await api.get<Post>(`/posts/${id}`)
  return response.data
}
