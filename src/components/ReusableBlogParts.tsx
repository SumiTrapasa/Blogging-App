import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface RenderHtmlProps {
  content: string | null | undefined;
  className?: string;
}

export const RenderHtml: React.FC<RenderHtmlProps> = ({
  content,
  className = "",
}) => {
  if (!content) return null;
  return (
    <div className={`text-gray-700 prose prose-indigo max-w-none ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
};

interface ConfirmModalProps {
  title: string;
  message: string;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
  isOpen: boolean;
  actionLabel?: string;
  isLoading?: boolean;
  variant?: "primary" | "error";
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  title,
  message,
  isLoading,
  onConfirm,
  onClose,
  isOpen,
  actionLabel = "Confirm",
  variant = "primary",
}) => {
  if (!isOpen) return null;

  return (
    <dialog className="modal modal-bottom sm:modal-middle" open>
      <div className="modal-box bg-white">
        <h3 className="font-bold text-lg text-gray-800">{title}</h3>
        <p className="py-4 text-gray-600">{message}</p>
        <div className="modal-action">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            className={`btn ${variant === "error" ? "btn-error" : "btn-primary"}`}
            onClick={async () => {
              await onConfirm();
              onClose();
            }}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              actionLabel
            )}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>Close</button>
      </form>
    </dialog>
  );
};

interface TagListProps {
  tags: string[] | null | undefined;
  className?: string;
}

export const TagList: React.FC<TagListProps> = ({ tags, className = "" }) => {
  if (!tags || tags.length === 0) return null;
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag, i) => (
        <span
          key={i}
          className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-indigo-200 transition-colors cursor-default"
        >
          {tag}
        </span>
      ))}
    </div>
  );
};
