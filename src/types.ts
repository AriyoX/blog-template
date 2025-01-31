export interface TeamMember {
  name: string;
  regNumber: string;
  profilePic: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: TeamMember;
  date: string;
  readTime: string;
  previewImage?: string;
}

export type SortOrder = 'newest' | 'oldest';