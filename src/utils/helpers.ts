import { doc, getDoc, Timestamp } from "firebase/firestore";
import { db } from "../config/firebase/firebaseconfig";
import toast from "react-hot-toast";
import { NotifyType } from "../types";
import { ERROR_MESSAGES, DATE_FORMATS } from "../constants/appConstants";

export const notify = (message: string, type: NotifyType = "info"): void => {
  switch (type) {
    case "success":
      toast.success(message, { duration: 4000 });
      break;
    case "error":
      toast.error(message, { duration: 5000 });
      break;
    case "warning":
      toast(message, { duration: 4000, icon: "⚠️" });
      break;
    case "info":
    default:
      toast(message, { duration: 3000 });
      break;
  }
};

export const handleFirebaseActionError = (
  error: unknown,
  actionName: string = "Operation",
): void => {
  let errorMessage: string = ERROR_MESSAGES.UNKNOWN_ERROR;

  if (typeof error === "string") {
    errorMessage = error;
  } else if (error instanceof Error) {
    errorMessage = error.message;

    if (errorMessage.includes("auth/email-already-in-use")) {
      errorMessage = ERROR_MESSAGES.AUTH_EMAIL_ALREADY_IN_USE;
    } else if (errorMessage.includes("auth/weak-password")) {
      errorMessage = ERROR_MESSAGES.AUTH_WEAK_PASSWORD;
    } else if (errorMessage.includes("auth/user-not-found")) {
      errorMessage = ERROR_MESSAGES.AUTH_USER_NOT_FOUND;
    } else if (errorMessage.includes("auth/wrong-password")) {
      errorMessage = ERROR_MESSAGES.AUTH_WRONG_PASSWORD;
    }
  }

  console.error(`[${actionName}] Error:`, error);

  notify(`${actionName} failed: ${errorMessage}`, "error");
};

export const fetchAuthorName = async (
  uid: string | undefined,
): Promise<string> => {
  if (!uid) return "Anonymous";
  try {
    const userRef = doc(db, "User", uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const data = userSnap.data();
      return `${data.FirstName} ${data.LastName}`;
    }
  } catch (error) {
    console.error("Error fetching author name:", error);
  }
  return "Anonymous";
};

export const formatBlogDate = (
  timestamp: Timestamp | undefined,
  isLongFormat: boolean = false,
): string => {
  if (!timestamp || typeof timestamp.toDate !== "function") {
    return "Recent";
  }

  try {
    const date = timestamp.toDate();
    const options = isLongFormat ? DATE_FORMATS.LONG : DATE_FORMATS.SHORT;
    return date.toLocaleDateString(undefined, options);
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Recent";
  }
};

export const isNotEmpty = (value: unknown): boolean => {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return !!value;
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
