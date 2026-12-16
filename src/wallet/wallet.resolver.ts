import { Args, Query, Resolver } from '@nestjs/graphql';
import { WalletService } from './wallet.service.js';
import { WalletSchema } from './wallet.schema.js';

@Resolver()
export class WalletResolver {
  constructor(private readonly usersService: WalletService) {}

  @Query(() => WalletSchema, { name: 'userWallet' })
  card(
    @Args('id', { type: () => Number }) id: number,
  ): Promise<WalletSchema | null> {
    return this.usersService.card(id);
  }
}
