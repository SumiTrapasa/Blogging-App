import React, { useState, useEffect, useCallback } from "react";
import { useForm, Controller } from "react-hook-form";
import SimpleMdeEditor from "react-simplemde-editor";
import { useAuth } from "../hooks/useAuth";
import { useBlogOperations } from "../hooks/useBlogOperations";
import useBlogStore from "../store/useBlogStore";
import { RenderHtml, TagList } from "../components/ReusableBlogParts";
import { notify } from "../utils/helpers";
import { VALIDATION_RULES } from "../utils/validation";
import { BlogFormData } from "../types";
import { MESSAGES, LOADING_LABELS } from "../constants/appConstants";

const Dashboard: React.FC = () => {
  const { user, isLoading: authLoading } = useAuth();
  const { myBlogs, setMyBlogs, removeBlog, hasFetchedMine } = useBlogStore();
  const { fetchBlogs, publishBlog, deleteBlog, fetchAuthorName } =
    useBlogOperations();

  const [loading, setLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<BlogFormData>();

  useEffect(() => {
    if (!authLoading) {
      if (user && !hasFetchedMine) {
        loadUserBlogs(user.uid);
      } else {
        setLoading(false);
      }
    }
  }, [user, authLoading, hasFetchedMine]);

  const loadUserBlogs = useCallback(
    async (userId: string) => {
      setLoading(true);
      try {
        const userBlogs = await fetchBlogs(userId);
        setMyBlogs(userBlogs);
      } finally {
        setLoading(false);
      }
    },
    [fetchBlogs, setMyBlogs],
  );

  const handleDeleteBlog = async (blogId: string): Promise<void> => {
    setIsDeleting(true);
    try {
      const success = await deleteBlog(blogId);
      if (success) {
        removeBlog(blogId);
        notify(MESSAGES.BLOG.DELETED_SUCCESS, "success");
      }
    } finally {
      setIsDeleting(false);
    }
  };

  const onSubmit = async (formData: BlogFormData): Promise<void> => {
    if (!user) return;

    setIsSubmitting(true);
    try {
      const authorName = await fetchAuthorName(user.uid);
      const docId = await publishBlog(formData, user.uid, authorName);

      if (docId) {
        notify(MESSAGES.BLOG.PUBLISHED_SUCCESS, "success");
        await loadUserBlogs(user.uid);
        reset();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg text-gray-500">Please log in to create blogs</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 flex flex-col items-center justify-start min-h-screen py-10">
      <div className="flex flex-col items-center w-full px-4">
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl w-full">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Create New Blog
          </h2>

          <input
            type="text"
            placeholder="Blog Title"
            className="input input-bordered w-full mb-4 bg-white hover:border-indigo-600 focus:border-indigo-600"
            {...register("Title", VALIDATION_RULES.title)}
          />
          {errors.Title && (
            <span className="text-red-500 block mb-4 text-sm">
              {errors.Title.message || MESSAGES.FORMS.FIELD_REQUIRED}
            </span>
          )}

          <input
            type="text"
            placeholder="Cover Image URL (optional)"
            className="input input-bordered w-full mb-4 bg-white hover:border-indigo-600 focus:border-indigo-600"
            {...register("imageUrl", VALIDATION_RULES.imageUrl)}
          />
          {errors.imageUrl && (
            <span className="text-red-500 block mb-4 text-sm">
              {errors.imageUrl.message}
            </span>
          )}

          <input
            type="text"
            placeholder="Tags (comma separated: tech, lifestyle, react)"
            className="input input-bordered w-full mb-4 bg-white hover:border-indigo-600 focus:border-indigo-600"
            {...register("tags")}
          />

          <div className="mb-4">
            <label className="label mb-2">
              <span className="label-text font-semibold">Blog Content</span>
            </label>
            <Controller
              name="mind"
              control={control}
              defaultValue=""
              rules={VALIDATION_RULES.content}
              render={({ field }) => (
                <SimpleMdeEditor
                  {...field}
                  placeholder="Write your blog content here..."
                  options={{
                    spellChecker: false,
                    autofocus: false,
                    toolbar: [
                      "bold",
                      "italic",
                      "heading",
                      "|",
                      "quote",
                      "unordered-list",
                      "ordered-list",
                      "|",
                      "link",
                      "image",
                      "|",
                      "preview",
                      "side-by-side",
                      "|",
                      "guide",
                    ],
                    minHeight: "250px",
                    status: false,
                    previewClass: ["prose", "max-w-none", "bg-white", "p-4"],
                  }}
                  className="mb-4"
                />
              )}
            />
          </div>
          {errors.mind && (
            <span className="text-red-500 block mb-4 text-sm">
              {errors.mind.message || MESSAGES.FORMS.FIELD_REQUIRED}
            </span>
          )}

          <button
            className="btn btn-primary w-full mb-10"
            disabled={isSubmitting || !user}
          >
            {isSubmitting ? LOADING_LABELS.PUBLISHING : LOADING_LABELS.PUBLISH}
          </button>
        </form>

        <div className="max-w-2xl mx-auto p-4 rounded-lg w-full">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">My Blogs</h2>

          {myBlogs.length > 0 ? (
            <div className="space-y-4">
              {myBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white shadow-lg rounded-lg p-5 hover:shadow-xl transition-shadow duration-300"
                >
                  <h3 className="text-xl font-semibold mb-2">{blog.Title}</h3>
                  <RenderHtml content={blog.mind} className="prose-sm mb-3" />
                  <TagList tags={blog.tags} className="mt-3 mb-4" />

                  <div className="flex justify-end gap-2">
                    <button
                      className="btn btn-sm btn-error"
                      onClick={() => handleDeleteBlog(blog.id)}
                      disabled={isDeleting}
                    >
                      {isDeleting
                        ? LOADING_LABELS.DELETING
                        : LOADING_LABELS.DELETE}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-lg text-gray-500">
                {MESSAGES.BLOG.NO_BLOGS_FOUND}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
