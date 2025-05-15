
export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  summary?: string;
  imageUrl?: string;
}
