import { CommentEntity } from '@app/article/comment.entity';

export interface CommentResponse {
  comment: CommentEntity | null;
}
