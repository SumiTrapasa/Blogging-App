import { useCallback } from "react";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  getDoc,
  DocumentData,
} from "firebase/firestore";
import { db } from "../config/firebase/firebaseconfig";
import { Blog, BlogFormData } from "../types";
import { COLLECTIONS, BLOG_CONSTANTS } from "../constants/appConstants";
import { handleFirebaseActionError } from "../utils/helpers";

export const useBlogOperations = () => {
  const fetchBlogs = useCallback(async (userId?: string): Promise<Blog[]> => {
    try {
      let q;
      if (userId) {
        q = query(
          collection(db, COLLECTIONS.BLOGS),
          where("authorId", "==", userId),
          orderBy("createdAt", "desc"),
        );
      } else {
        q = query(
          collection(db, COLLECTIONS.BLOGS),
          orderBy("createdAt", "desc"),
        );
      }

      const querySnapshot = await getDocs(q);
      const blogs = querySnapshot.docs.map((docSnapshot) => ({
        id: docSnapshot.id,
        ...docSnapshot.data(),
      })) as Blog[];

      return blogs;
    } catch (error) {
      handleFirebaseActionError(error, "Fetching blogs");
      return [];
    }
  }, []);

  /**
   * Fetches a single blog by ID
   */
  const fetchBlogById = useCallback(
    async (blogId: string): Promise<Blog | null> => {
      try {
        const docRef = doc(db, COLLECTIONS.BLOGS, blogId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          return { id: docSnap.id, ...docSnap.data() } as Blog;
        }
        return null;
      } catch (error) {
        handleFirebaseActionError(error, "Fetching blog");
        return null;
      }
    },
    [],
  );

  const publishBlog = useCallback(
    async (
      formData: BlogFormData,
      userId: string,
      authorName: string,
    ): Promise<string | null> => {
      try {
        const blogPayload = {
          Title: formData.Title,
          mind: formData.mind,
          imageUrl: formData.imageUrl || "",
          tags: formData.tags
            ? formData.tags.split(",").map((tag) => tag.trim())
            : [],
          authorId: userId,
          authorName,
          createdAt: serverTimestamp(),
        };

        const docRef = await addDoc(
          collection(db, COLLECTIONS.BLOGS),
          blogPayload,
        );
        return docRef.id;
      } catch (error) {
        handleFirebaseActionError(error, "Publishing blog");
        return null;
      }
    },
    [],
  );

  const deleteBlog = useCallback(async (blogId: string): Promise<boolean> => {
    try {
      await deleteDoc(doc(db, COLLECTIONS.BLOGS, blogId));
      return true;
    } catch (error) {
      handleFirebaseActionError(error, "Deleting blog");
      return false;
    }
  }, []);

  const fetchUserProfile = useCallback(
    async (userId: string): Promise<DocumentData | null> => {
      try {
        const docRef = doc(db, COLLECTIONS.USERS, userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          return docSnap.data();
        }
        return null;
      } catch (error) {
        handleFirebaseActionError(error, "Fetching user profile");
        return null;
      }
    },
    [],
  );

  const fetchAuthorName = useCallback(
    async (userId: string | undefined): Promise<string> => {
      if (!userId) return BLOG_CONSTANTS.DEFAULT_AUTHOR_NAME;

      const userData = await fetchUserProfile(userId);
      if (userData?.FirstName && userData?.LastName) {
        return `${userData.FirstName} ${userData.LastName}`;
      }
      return BLOG_CONSTANTS.DEFAULT_AUTHOR_NAME;
    },
    [fetchUserProfile],
  );

  return {
    fetchBlogs,
    fetchBlogById,
    publishBlog,
    deleteBlog,
    fetchUserProfile,
    fetchAuthorName,
  };
};
