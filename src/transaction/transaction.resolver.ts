import { Args, Resolver, Mutation, Float } from '@nestjs/graphql';
import { TransactionService } from './transaction.service.js';
import { TransactionSchema } from './transaction.schema.js';

@Resolver()
export class TransactionResolver {
  constructor(private readonly transactionService: TransactionService) {}

  @Mutation(() => TransactionSchema, { name: 'incoming' })
  incoming(
    @Args('accountTo') accountTo: number,
    @Args('amount', { type: () => Float }) amount: number,
  ) {
    return this.transactionService.incoming(accountTo, amount);
  }

  @Mutation(() => TransactionSchema, { name: 'outgoing' })
  outgoing(
    @Args('accountFrom') accountFrom: number,
    @Args('amount', { type: () => Float }) amount: number,
  ) {
    return this.transactionService.outgoing(accountFrom, amount);
  }

  @Mutation(() => TransactionSchema, { name: 'move' })
  move(
    @Args('accountFrom') accountFrom: number,
    @Args('accountTo') accountTo: number,
    @Args('amount', { type: () => Float }) amount: number,
  ) {
    return this.transactionService.move(accountFrom, accountTo, amount);
  }
}
