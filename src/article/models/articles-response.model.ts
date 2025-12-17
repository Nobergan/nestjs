import { Article } from '@app/article/models/article.type';

export interface ArticlesResponse {
  articles: Article[];
  articlesCount: number;
}
