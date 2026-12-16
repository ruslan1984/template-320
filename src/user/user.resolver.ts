import { Args, Query, Resolver } from '@nestjs/graphql';
import { UserService } from './user.service.js';
import { UserSchema } from './user.schema.js';

@Resolver()
export class UserResolver {
  constructor(private readonly usersService: UserService) {}

  @Query(() => [UserSchema], { name: 'userList' })
  list(@Args('name') name: string): Promise<UserSchema[] | null> {
    return this.usersService.list(name);
  }
}
