export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'hogar' | 'coche' | 'vida' | 'salud' | 'guia' | 'blog';
  excerpt: string;
  content: string;
  date: string;
  author: string;
  metaDescription: string;
}

export type Category = 'hogar' | 'coche' | 'vida' | 'salud' | 'guia' | 'blog';
