import { Query, Resolver } from '@nestjs/graphql';

@Resolver()
export class AppResolver {
  @Query(() => String, { name: 'ping' })
  ping(): string {
    return 'pong';
  }
}
