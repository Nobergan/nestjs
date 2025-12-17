import { ArticleEntity } from '@app/article/article.entity';

export type Article = Omit<ArticleEntity, 'updateTimestamp'>;
