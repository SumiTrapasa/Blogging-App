import { Timestamp } from "firebase/firestore";

export interface Blog {
  id: string;
  Title: string;
  mind: string;
  imageUrl?: string;
  tags?: string[];
  authorId: string;
  authorName: string;
  createdAt: Timestamp;
}

export interface UserProfileData {
  FirstName: string;
  LastName: string;
  Email: string;
  ProfileImageUrl?: string;
}

export interface BlogFormData {
  Title: string;
  imageUrl?: string;
  tags?: string;
  mind: string;
}

export type NotifyType = "info" | "success" | "error" | "warning";

export interface LoginFormInputs {
  email: string;
  password: string;
}

export interface RegisterFormInputs {
  FirstName: string;
  LastName: string;
  email: string;
  password: string;
}
