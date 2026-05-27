import { create } from "zustand";
import { Blog } from "../types";

interface BlogStore {
  blogs: Blog[];
  myBlogs: Blog[];
  hasFetchedAll: boolean;
  hasFetchedMine: boolean;
  setBlogs: (blogs: Blog[]) => void;
  setMyBlogs: (myBlogs: Blog[]) => void;
  addBlog: (blog: Blog) => void;
  removeBlog: (id: string) => void;
  clearStore: () => void;
}

const useBlogStore = create<BlogStore>((set) => ({
  blogs: [],
  myBlogs: [],
  hasFetchedAll: false,
  hasFetchedMine: false,
  setBlogs: (blogs) => set({ blogs, hasFetchedAll: true }),
  setMyBlogs: (myBlogs) => set({ myBlogs, hasFetchedMine: true }),
  addBlog: (blog) =>
    set((state) => ({
      blogs: [blog, ...state.blogs],
      myBlogs: [blog, ...state.myBlogs],
    })),
  removeBlog: (id) =>
    set((state) => ({
      blogs: state.blogs.filter((blog) => blog.id !== id),
      myBlogs: state.myBlogs.filter((blog) => blog.id !== id),
    })),
  clearStore: () =>
    set({
      blogs: [],
      myBlogs: [],
      hasFetchedAll: false,
      hasFetchedMine: false,
    }),
}));

export default useBlogStore;
