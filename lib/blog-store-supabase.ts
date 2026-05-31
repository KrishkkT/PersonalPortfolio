import type { BlogPost } from "@/types/blog"
import * as localStore from "./blog-store"

export const blogStoreSupabase = {
  async getAllPosts(includeUnpublished = false): Promise<BlogPost[]> {
    const posts = localStore.getAllPosts()
    return includeUnpublished ? posts : posts.filter(post => post.published)
  },

  async getPosts(limit?: number): Promise<BlogPost[]> {
    const posts = localStore.getAllPosts().filter(post => post.published)
    if (limit) {
      return posts.slice(0, limit)
    }
    return posts
  },

  async getPost(slug: string): Promise<BlogPost | null> {
    const post = localStore.getPostBySlug(slug)
    if (!post || !post.published) return null
    return post
  },

  async getPostBySlug(slug: string): Promise<BlogPost | null> {
    return this.getPost(slug)
  },

  async addPost(postData: Partial<BlogPost>): Promise<BlogPost | null> {
    const cleanData: any = {
      title: postData.title || "Untitled",
      slug: postData.slug || "untitled",
      intro: postData.intro || "",
      content: postData.content || "",
      tags: postData.tags || [],
      imageUrls: postData.imageUrls || [],
      published: postData.published ?? true,
      author: postData.author || "KT",
      date: postData.date || new Date().toISOString().split("T")[0],
      readingTime: postData.readingTime || 5,
      subheadings: postData.subheadings || [],
      codeSnippets: postData.codeSnippets || [],
    }
    try {
      return localStore.createPost(cleanData)
    } catch (e) {
      return null
    }
  },

  async updatePost(slug: string, postData: Partial<BlogPost>): Promise<BlogPost | null> {
    try {
      return localStore.updatePost(slug, postData)
    } catch (e) {
      return null
    }
  },

  async deletePost(slug: string): Promise<boolean> {
    try {
      return localStore.deletePost(slug)
    } catch (e) {
      return false
    }
  },
}
