/**
 * Application-wide constants
 * Centralized place for magic strings, Firebase collection names, and error messages
 */

// Firestore Collections
export const COLLECTIONS = {
  BLOGS: "Blogs",
  USERS: "User",
} as const;

// Blog Constants
export const BLOG_CONSTANTS = {
  DEFAULT_AUTHOR_NAME: "Anonymous",
  DEFAULT_COVER_LETTER: "D",
  MIN_TITLE_LENGTH: 5,
  MAX_TITLE_LENGTH: 100,
  MIN_CONTENT_LENGTH: 20,
} as const;

// UI Messages
export const MESSAGES = {
  BLOG: {
    PUBLISHED_SUCCESS: "Blog published successfully!",
    DELETED_SUCCESS: "Blog deleted successfully",
    FETCH_ERROR: "Failed to fetch blogs",
    DELETE_CONFIRM_TITLE: "Delete Blog Post",
    DELETE_CONFIRM_MESSAGE:
      "Are you sure you want to delete this blog? This action cannot be undone.",
    NO_BLOGS_FOUND: "No blogs found",
    NOT_FOUND: "Blog not found!",
    LOADING: "Loading...",
  },
  AUTH: {
    LOGOUT_CONFIRM_TITLE: "Confirm Logout",
    LOGOUT_CONFIRM_MESSAGE: "Are you sure you want to log out of your account?",
    LOGIN_SUCCESS: "Login successful",
    REGISTER_SUCCESS: "Registration successful",
    LOGOUT_SUCCESS: "Sign-out successful",
  },
  PROFILE: {
    LOADING: "Loading profile data...",
    FETCH_ERROR: "Failed to fetch user profile",
  },
  FORMS: {
    FIELD_REQUIRED: "This field is required",
    INVALID_EMAIL: "Please enter a valid email",
    PASSWORD_TOO_SHORT: "Password must be at least 6 characters",
    FIRST_NAME_REQUIRED: "First name is required",
    LAST_NAME_REQUIRED: "Last name is required",
  },
} as const;

// Loading States
export const LOADING_LABELS = {
  PUBLISHING: "Publishing...",
  PUBLISH: "Publish Blog",
  DELETING: "Deleting...",
  DELETE: "Delete",
  LOGGING_IN: "Logging in...",
  LOGIN: "Login",
  REGISTERING: "Registering...",
  REGISTER: "Register",
  SAVING: "Saving...",
} as const;

// Blog Filters
export const BLOG_FILTERS = {
  ALL: "all",
  MINE: "mine",
} as const;

// Form Fields
export const FORM_FIELD_NAMES = {
  TITLE: "Title",
  CONTENT: "mind", // Keep original field name for DB compatibility
  IMAGE_URL: "imageUrl",
  TAGS: "tags",
  EMAIL: "email",
  PASSWORD: "password",
  FIRST_NAME: "FirstName",
  LAST_NAME: "LastName",
} as const;

// Date Formats
export const DATE_FORMATS = {
  LONG: { dateStyle: "long" as const },
  SHORT: { dateStyle: "short" as const },
} as const;

// Routes
export const ROUTES = {
  HOME: "/",
  PROFILE: "/profile",
  LOGIN: "/login",
  REGISTER: "/register",
  BLOG_DETAIL: "/blog/:id",
  NOT_FOUND: "*",
} as const;

// CSS Classes
export const BUTTON_CLASSES = {
  PRIMARY: "btn btn-primary",
  GHOST: "btn btn-ghost",
  ERROR: "btn btn-error",
  SUCCESS: "btn btn-success",
} as const;

// Tag Configuration
export const TAG_DEFAULTS = {
  SAMPLE_TAGS: "tech, travel, react",
} as const;

// Error Messages for Firebase
export const ERROR_MESSAGES = {
  AUTH_EMAIL_ALREADY_IN_USE: "This email is already registered",
  AUTH_WEAK_PASSWORD: "Password is too weak (minimum 6 characters)",
  AUTH_USER_NOT_FOUND: "User not found",
  AUTH_WRONG_PASSWORD: "Invalid credentials",
  UNKNOWN_ERROR: "An unexpected error occurred",
} as const;
