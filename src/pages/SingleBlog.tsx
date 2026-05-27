import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { RenderHtml, TagList } from "../components/ReusableBlogParts";
import { Blog } from "../types";
import { formatBlogDate } from "../utils/helpers";
import { useBlogOperations } from "../hooks/useBlogOperations";
import useBlogStore from "../store/useBlogStore";
import { MESSAGES, ROUTES } from "../constants/appConstants";

const SingleBlog: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { blogs, myBlogs } = useBlogStore();
  const { fetchBlogById } = useBlogOperations();

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Check cache at the top level of the component to follow React Hook rules
  const cachedBlog = useMemo(
    () => [...blogs, ...myBlogs].find((b) => b.id === id),
    [blogs, myBlogs, id],
  );

  useEffect(() => {
    const loadBlog = async () => {
      // Use the memoized cached value first
      if (cachedBlog) {
        setBlog(cachedBlog);
        setLoading(false);
        return;
      }

      if (!id) return;

      setLoading(true);
      try {
        // Fetch from database
        const fetchedBlog = await fetchBlogById(id);
        if (fetchedBlog) {
          setBlog(fetchedBlog);
        }
      } finally {
        setLoading(false);
      }
    };

    loadBlog();
  }, [id, cachedBlog, fetchBlogById]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            {MESSAGES.BLOG.NOT_FOUND}
          </h1>
          <button
            onClick={() => navigate(ROUTES.HOME)}
            className="btn btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const coverInitial = blog.Title?.charAt(0) || "D";

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-4 pt-10">
        <button onClick={() => navigate(-1)} className="btn btn-ghost mb-6">
          ← Back to Feed
        </button>

        {blog.imageUrl ? (
          <img
            src={blog.imageUrl}
            alt={blog.Title}
            className="w-full h-[450px] object-cover rounded-3xl shadow-lg mb-10"
          />
        ) : (
          <div className="w-full h-[300px] bg-gradient-to-br from-indigo-500 to-indigo-800 rounded-3xl shadow-lg mb-10 flex items-center justify-center text-white text-9xl font-black uppercase">
            {coverInitial}
          </div>
        )}

        <TagList tags={blog.tags} className="mb-6" />

        <h1 className="text-5xl font-black mb-10 text-gray-900 leading-tight">
          {blog.Title}
        </h1>

        <RenderHtml content={blog.mind} className="text-lg leading-relaxed" />
        <div className="flex items-center gap-3 mt-16 pt-8 border-t text-gray-500 flex-wrap">
          <div className="badge badge-outline p-4 font-semibold text-indigo-600 border-indigo-200">
            By {blog.authorName}
          </div>
          <span>•</span>
          <span className="text-sm">
            {formatBlogDate(blog.createdAt, true)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;
