import { User } from '@app/user/models/user.type';

export interface UserResponse {
  user: User & { token: string };
}
