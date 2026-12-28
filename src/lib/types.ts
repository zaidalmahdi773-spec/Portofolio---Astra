/** Domain types shared across server and client code. */

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  technologies: string[];
  coverImage: string | null; // R2 file key
  gallery: string[];
  projectDate: string;
  liveUrl: string | null;
  sourceUrl: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  organization: string;
  date: string;
  certificateImage: string | null;
  verifyUrl: string | null;
  published: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface Setting {
  siteName: string;
  name: string;
  jobTitle: string;
  bio: string;
  profileImage: string | null;
  skills: string[];
  interests: string[];
  contactEmail: string;
  location: string;
  socials: { label: string; url: string }[];
  defaultLanguage: "ar" | "en";
}

export interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}
