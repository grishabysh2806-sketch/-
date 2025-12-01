export interface ArticleContent {
  type: 'text' | 'image' | 'header';
  value: string;
}

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  category: string;
  date: string;
  content?: ArticleContent[]; // Content for the detail page
}

export interface NavItem {
  label: string;
  path: string;
}

export enum PageState {
  HOME = 'HOME',
  GALLERY = 'GALLERY',
  ABOUT = 'ABOUT',
  ARTICLE_DETAIL = 'ARTICLE_DETAIL'
}