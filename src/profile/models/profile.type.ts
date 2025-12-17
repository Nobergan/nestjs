import { User } from '@app/user/models/user.type';

export type Profile = User & {
  following: boolean;
};
