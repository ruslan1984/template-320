import { ObjectType, Field, Float } from '@nestjs/graphql';
import { TransactionSchema } from '../transaction/transaction.schema.js';

@ObjectType()
export class TransactionListSchema {
  @Field(() => [TransactionSchema], { nullable: true })
  outgoing?: [TransactionSchema];

  @Field(() => [TransactionSchema], { nullable: true })
  incoming?: [TransactionSchema];
}

@ObjectType()
export class AccountSchema {
  @Field({ nullable: true })
  id?: number;

  @Field({ nullable: true })
  currency?: string;

  @Field(() => Float, { nullable: true })
  available?: number;

  @Field(() => Float, { nullable: true })
  balance?: number;

  @Field(() => TransactionListSchema, { nullable: true })
  transactions?: TransactionListSchema;
}
