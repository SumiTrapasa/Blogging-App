import React, {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { useNavigate } from "react-router-dom";
import { Timestamp } from "firebase/firestore";
import { useAuth } from "../hooks/useAuth";
import { useBlogOperations } from "../hooks/useBlogOperations";
import { ConfirmModal } from "../components/ReusableBlogParts";
import BlogCard from "../components/BlogCard";
import { notify } from "../utils/helpers";
import CreateBlogModal, {
  CreateBlogModalHandle,
} from "../components/CreateBlogModal";
import { Blog, BlogFormData } from "../types";
import useBlogStore from "../store/useBlogStore";
import {
  BLOG_FILTERS,
  MESSAGES,
  LOADING_LABELS,
} from "../constants/appConstants";

type BlogFilterType = (typeof BLOG_FILTERS)[keyof typeof BLOG_FILTERS];

const Home: React.FC = () => {
  const {
    blogs,
    myBlogs,
    setBlogs,
    setMyBlogs,
    hasFetchedAll,
    hasFetchedMine,
    addBlog,
    removeBlog,
  } = useBlogStore();

  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { fetchBlogs, publishBlog, deleteBlog, fetchAuthorName } =
    useBlogOperations();

  const [filter, setFilter] = useState<BlogFilterType>(BLOG_FILTERS.ALL);
  const [loading, setLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [blogToDelete, setBlogToDelete] = useState<string | null>(null);

  const deleteModalRef = useRef<HTMLDialogElement>(null);
  const createModalRef = useRef<CreateBlogModalHandle>(null);
  const navigate = useNavigate();

  /**
   * Fetch blogs based on filter and user
   */
  const loadBlogs = useCallback(
    async (userId?: string, isUserBlogs: boolean = false) => {
      setLoading(true);
      try {
        const fetchedBlogs = await fetchBlogs(userId);
        if (isUserBlogs) {
          setMyBlogs(fetchedBlogs);
        } else {
          setBlogs(fetchedBlogs);
        }
      } finally {
        setLoading(false);
      }
    },
    [fetchBlogs, setBlogs, setMyBlogs],
  );

  /**
   * Handle initial data fetching based on auth state and filter
   */
  useEffect(() => {
    if (authLoading) return;

    const isMine = filter === BLOG_FILTERS.MINE;

    if (isMine) {
      if (isAuthenticated && user) {
        if (!hasFetchedMine) {
          loadBlogs(user.uid, true);
        } else {
          setLoading(false);
        }
      } else {
        // Redirect to ALL if not authenticated
        setFilter(BLOG_FILTERS.ALL);
      }
    } else {
      if (!hasFetchedAll) {
        loadBlogs(undefined, false);
      } else {
        setLoading(false);
      }
    }
  }, [
    filter,
    isAuthenticated,
    user,
    authLoading,
    hasFetchedAll,
    hasFetchedMine,
    loadBlogs,
  ]);

  const handleDeleteRequest = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setBlogToDelete(id);
    deleteModalRef.current?.showModal();
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!blogToDelete) return;
    setIsDeleting(true);
    try {
      const success = await deleteBlog(blogToDelete);
      if (success) {
        removeBlog(blogToDelete);
        deleteModalRef.current?.close();
        notify(MESSAGES.BLOG.DELETED_SUCCESS, "success");
      }
    } finally {
      setIsDeleting(false);
    }
  }, [blogToDelete, deleteBlog, removeBlog]);

  const onSubmit = useCallback(
    async (formData: BlogFormData) => {
      if (!user) return;

      setIsSubmitting(true);
      try {
        const authorName = await fetchAuthorName(user.uid);

        const docId = await publishBlog(formData, user.uid, authorName);

        if (docId) {
          addBlog({
            id: docId,
            Title: formData.Title,
            mind: formData.mind,
            imageUrl: formData.imageUrl || "",
            tags: formData.tags
              ? formData.tags.split(",").map((t) => t.trim())
              : [],
            authorId: user.uid,
            authorName,
            createdAt: Timestamp.now(),
          } as Blog);

          notify(MESSAGES.BLOG.PUBLISHED_SUCCESS, "success");
          createModalRef.current?.resetForm();
          createModalRef.current?.close();
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [user, publishBlog, fetchAuthorName, addBlog],
  );

  const displayBlogs = useMemo(
    () => (filter === BLOG_FILTERS.ALL ? blogs : myBlogs),
    [filter, blogs, myBlogs],
  );

  const pageTitle =
    filter === BLOG_FILTERS.ALL ? "Explore Stories" : "My Blogs";

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-extrabold text-gray-800">{pageTitle}</h1>

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <>
                <div className="join bg-white shadow-sm border border-gray-200">
                  <button
                    className={`join-item btn btn-sm ${
                      filter === BLOG_FILTERS.ALL ? "btn-primary" : "btn-ghost"
                    }`}
                    onClick={() => setFilter(BLOG_FILTERS.ALL)}
                  >
                    All
                  </button>
                  <button
                    className={`join-item btn btn-sm ${
                      filter === BLOG_FILTERS.MINE ? "btn-primary" : "btn-ghost"
                    }`}
                    onClick={() => setFilter(BLOG_FILTERS.MINE)}
                  >
                    Mine
                  </button>
                </div>
                <button
                  className="btn btn-primary btn-sm gap-2"
                  onClick={() => createModalRef.current?.showModal()}
                >
                  + Create Blog
                </button>
              </>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center h-64 items-center">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : displayBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayBlogs.map((item) => (
              <BlogCard
                key={item.id}
                item={item}
                filter={filter}
                onNavigate={(id) => navigate(`/blog/${id}`)}
                onDelete={handleDeleteRequest}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-dashed border-gray-300">
            <h2 className="text-xl font-medium text-gray-400">
              {MESSAGES.BLOG.NO_BLOGS_FOUND}
            </h2>
          </div>
        )}
      </div>

      <ConfirmModal
        ref={deleteModalRef}
        title={MESSAGES.BLOG.DELETE_CONFIRM_TITLE}
        message={MESSAGES.BLOG.DELETE_CONFIRM_MESSAGE}
        onConfirm={confirmDelete}
        variant="error"
        isLoading={isDeleting}
        actionLabel={LOADING_LABELS.DELETE}
      />

      <CreateBlogModal
        ref={createModalRef}
        onSubmit={onSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default Home;
