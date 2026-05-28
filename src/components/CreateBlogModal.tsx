import React, { useMemo, useCallback } from "react";
import { useForm, Controller } from "react-hook-form";
import SimpleMdeEditor from "react-simplemde-editor";
import { BlogFormData } from "../types";
import { VALIDATION_RULES } from "../utils/validation";
import { LOADING_LABELS, TAG_DEFAULTS } from "../constants/appConstants";

interface CreateBlogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BlogFormData) => void | Promise<void>;
  isSubmitting: boolean;
}

const CreateBlogModal: React.FC<CreateBlogModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
}) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<BlogFormData>({
    mode: "onBlur",
  });

  const handleFormSubmit = useCallback(
    async (data: BlogFormData) => {
      await onSubmit(data);
      reset();
      onClose();
    },
    [onSubmit, reset, onClose],
  );

  const mdeOptions = useMemo(
    () => ({
      spellChecker: false,
      minHeight: "200px",
      status: false,
      toolbarSticky: false,
      previewClass: ["prose", "max-w-none", "bg-white", "p-4"],
    }),
    [],
  );

  if (!isOpen) return null;

  return (
    <dialog className="modal modal-bottom sm:modal-middle" open>
      <div className="modal-box bg-white max-w-screen-xl w-11/12">
        <button
          onClick={onClose}
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </button>

        <h3 className="font-bold text-2xl mb-6 text-gray-800 border-b pb-4">
          Create New Blog
        </h3>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Title</span>
            </label>
            <input
              type="text"
              placeholder="Enter a catchy title..."
              className="input input-bordered w-full bg-white border-gray-300 focus:border-primary"
              {...register("Title", VALIDATION_RULES.title)}
            />
            {errors.Title && (
              <span className="text-red-500 text-xs mt-1">
                {errors.Title.message}
              </span>
            )}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Cover Image URL</span>
              <span className="label-text-alt text-gray-500">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="Paste an image URL..."
              className="input input-bordered w-full bg-white border-gray-300 focus:border-primary"
              {...register("imageUrl", VALIDATION_RULES.imageUrl)}
            />
            {errors.imageUrl && (
              <span className="text-red-500 text-xs mt-1">
                {errors.imageUrl.message}
              </span>
            )}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Tags</span>
              <span className="label-text-alt text-gray-500">(optional)</span>
            </label>
            <input
              type="text"
              placeholder={TAG_DEFAULTS.SAMPLE_TAGS}
              className="input input-bordered w-full bg-white border-gray-300 focus:border-primary"
              {...register("tags")}
            />
            <label className="label">
              <span className="label-text-alt text-gray-400 text-xs">
                Separate with commas
              </span>
            </label>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">
                Content (Markdown)
              </span>
            </label>
            <div className="bg-white">
              <Controller
                name="mind"
                control={control}
                defaultValue=""
                rules={VALIDATION_RULES.content}
                render={({ field }) => (
                  <SimpleMdeEditor
                    {...field}
                    placeholder="Write your blog content here..."
                    options={mdeOptions}
                    className="mb-4"
                  />
                )}
              />
            </div>
            {errors.mind && (
              <span className="text-red-500 text-xs mt-1">
                {errors.mind.message}
              </span>
            )}
          </div>

          <div className="modal-action">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? LOADING_LABELS.PUBLISHING
                : LOADING_LABELS.PUBLISH}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>Close</button>
      </form>
    </dialog>
  );
};

export default React.memo(CreateBlogModal);
