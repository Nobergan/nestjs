import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ArticleService } from '@app/article/article.service';
import { AuthGuard } from '@app/user/guards/auth.guard';
import { User } from '@app/user/decorators/user.decorator';
import { UserEntity } from '@app/user/user.entity';
import { CreateArticleDto } from '@app/article/dto/create-article.dto';
import { ArticleResponse } from '@app/article/models/article-response.model';
import { ArticlesResponse } from '@app/article/models/articles-response.model';
import { GetAllArticlesQuery } from '@app/article/models/get-all-articles-query.model';
import { BackendValidationPipe } from '@app/shared/pipes/backend-validation.pipe';
import { CommentResponse } from '@app/article/models/comment-response.model';
import { CreateCommentDto } from '@app/article/dto/create-comment.dto';

@Controller('articles')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Get()
  async getAllArticles(
    @User('id') currentUserId: number,
    @Query() query: GetAllArticlesQuery,
  ): Promise<ArticlesResponse> {
    return await this.articleService.getAllArticles(currentUserId, query);
  }

  @Get('feed')
  async getFeed(
    @User('id') currentUserId: number,
    @Query() query: any,
  ): Promise<ArticlesResponse> {
    return await this.articleService.getFeed(currentUserId, query);
  }

  @Post()
  @UseGuards(AuthGuard)
  @UsePipes(new ValidationPipe())
  async createArticle(
    @User() currentUser: UserEntity,
    @Body('article') createArticleDto: CreateArticleDto,
  ): Promise<ArticleResponse> {
    const article = await this.articleService.createArticle(
      currentUser,
      createArticleDto,
    );

    return this.articleService.buildArticleResponse(article);
  }

  @Post(':slug/comments')
  @UseGuards(AuthGuard)
  async addCommentToArticle(
    @User() currentUser: UserEntity,
    @Param('slug') slug: string,
    @Body('comment') createCommentDto: CreateCommentDto,
  ): Promise<CommentResponse> {
    const comment = await this.articleService.addCommentToArticle(
      currentUser,
      slug,
      createCommentDto,
    );

    return this.articleService.buildCommentResponse(comment);
  }

  @Put(':slug')
  @UseGuards(AuthGuard)
  @UsePipes(new BackendValidationPipe())
  async updateArticle(
    @User('id') currentUserId: number,
    @Body('article') updateArticleDto: CreateArticleDto,
    @Param('slug') slug: string,
  ): Promise<ArticleResponse> {
    const article = await this.articleService.updateArticle(
      currentUserId,
      updateArticleDto,
      slug,
    );

    return this.articleService.buildArticleResponse(article);
  }

  @Get(':slug')
  async getArticleBySlug(
    @Param('slug') slug: string,
  ): Promise<ArticleResponse> {
    const article = await this.articleService.getArticleBySlug(slug);

    return this.articleService.buildArticleResponse(article);
  }

  @Delete(':slug')
  async deleteArticle(
    @User('id') currentUserId: number,
    @Param('slug') slug: string,
  ) {
    return await this.articleService.deleteArticle(currentUserId, slug);
  }

  @Post(':slug/favorite')
  @UseGuards(AuthGuard)
  async addArticleToFavorites(
    @User('id') currentUserId: number,
    @Param('slug') slug: string,
  ): Promise<ArticleResponse> {
    const article = await this.articleService.addArticleToFavorites(
      currentUserId,
      slug,
    );

    return this.articleService.buildArticleResponse(article);
  }

  @Delete(':slug/favorite')
  @UseGuards(AuthGuard)
  async deleteArticleFromFavorites(
    @User('id') currentUserId: number,
    @Param('slug') slug: string,
  ): Promise<ArticleResponse> {
    const article = await this.articleService.deleteArticleFromFavorites(
      currentUserId,
      slug,
    );

    return this.articleService.buildArticleResponse(article);
  }
}
