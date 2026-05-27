/**
 * Form validation utilities
 */

export const VALIDATION_RULES = {
  email: {
    required: "Email is required",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please enter a valid email address",
    },
  },
  password: {
    required: "Password is required",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters",
    },
  },
  firstName: {
    required: "First name is required",
    minLength: {
      value: 2,
      message: "First name must be at least 2 characters",
    },
  },
  lastName: {
    required: "Last name is required",
    minLength: {
      value: 2,
      message: "Last name must be at least 2 characters",
    },
  },
  title: {
    required: "Blog title is required",
    minLength: {
      value: 5,
      message: "Title must be at least 5 characters",
    },
    maxLength: {
      value: 100,
      message: "Title must not exceed 100 characters",
    },
  },
  content: {
    required: "Blog content is required",
    minLength: {
      value: 20,
      message: "Content must be at least 20 characters",
    },
  },
  imageUrl: {
    pattern: {
      value: /^https?:\/\/.+/i,
      message: "Please enter a valid image URL",
    },
  },
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPassword = (password: string): boolean => {
  return password.length >= 6;
};

export const isValidTitle = (title: string): boolean => {
  return title.length >= 5 && title.length <= 100;
};

export const isValidImageUrl = (url: string): boolean => {
  if (!url) return true; // Optional field
  const urlRegex = /^https?:\/\/.+/i;
  return urlRegex.test(url);
};

export const parseTags = (tagsString: string | undefined): string[] => {
  if (!tagsString) return [];
  return tagsString
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);
};
