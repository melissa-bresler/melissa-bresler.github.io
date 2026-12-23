export type BlogPostDTO = {
  id: string;
  date: Date;
  title?: string;
  tags?: string[];
  blogText: string;
  imageAlt: string;
  keyChanges: string[];
  image: string;
  gameId: string;
};

export interface BlogEntryData {
  id: string;
  date: string | Date;
  title?: string;
  tags?: string[];
  blogText: string;
  image: string;
  imageAlt: string;
  keyChanges: string[];
}
