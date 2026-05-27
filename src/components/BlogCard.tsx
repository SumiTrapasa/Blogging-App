import React from "react";
import { TagList } from "./ReusableBlogParts";
import { Blog } from "../types";
import { formatBlogDate } from "../utils/helpers";
import { BLOG_FILTERS, BLOG_CONSTANTS } from "../constants/appConstants";

interface BlogCardProps {
  item: Blog;
  filter: string;
  onNavigate: (id: string) => void;
  onDelete: (e: React.MouseEvent, id: string) => void;
}

const BlogCard: React.FC<BlogCardProps> = ({
  item,
  filter,
  onNavigate,
  onDelete,
}) => {
  const coverLetter =
    item.Title?.charAt(0).toUpperCase() || BLOG_CONSTANTS.DEFAULT_COVER_LETTER;

  return (
    <div
      className="card bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-transparent hover:border-indigo-200 group"
      onClick={() => onNavigate(item.id)}
    >
      {/* Cover Image or Placeholder */}
      {item.imageUrl ? (
        <figure className="h-48 overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.Title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </figure>
      ) : (
        <div className="h-48 rounded-t-3xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white text-5xl font-black uppercase">
          {coverLetter}
        </div>
      )}

      {/* Card Content */}
      <div className="card-body p-5">
        <TagList tags={item.tags} className="mb-2" />

        <h2 className="card-title text-lg leading-tight mb-2 group-hover:text-indigo-700 transition-colors line-clamp-2">
          {item.Title}
        </h2>

        <div className="mt-auto pt-2 border-t">
          {filter === BLOG_FILTERS.MINE ? (
            <div className="flex justify-end gap-2">
              <button
                className="btn btn-xs btn-error btn-outline"
                onClick={(e) => onDelete(e, item.id)}
              >
                Delete
              </button>
            </div>
          ) : (
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-400">
              <span className="font-bold text-indigo-600 truncate">
                {item.authorName}
              </span>
              <span className="flex-shrink-0">
                {formatBlogDate(item.createdAt)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(BlogCard);
