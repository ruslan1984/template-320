import { ObjectType, Field, Float } from '@nestjs/graphql';
import { TransactionSchema } from '../transaction/transaction.schema.js';
import { AccountSchema } from '../account/account.schema.js';

@ObjectType()
export class AccountMonthSchema {
  @Field({ nullable: true })
  id?: number;

  @Field(() => [TransactionSchema], { nullable: true })
  outgoing?: [TransactionSchema];

  @Field(() => [TransactionSchema], { nullable: true })
  incoming?: [TransactionSchema];

  @Field({ nullable: true })
  currency?: string;

  @Field(() => Float, { nullable: true })
  income?: number;

  @Field(() => Float, { nullable: true })
  expense?: number;

  @Field(() => Float, { nullable: true })
  count?: number;
}

@ObjectType()
export class MonthlyStatsSchema {
  @Field({ nullable: true })
  month?: string;

  @Field(() => [AccountMonthSchema], { nullable: true })
  accounts?: [AccountMonthSchema];
}

@ObjectType()
export class WalletSchema {
  @Field({ nullable: true })
  id?: number;

  @Field({ nullable: true })
  name?: string;

  @Field(() => [AccountSchema], { nullable: true })
  accounts?: [AccountSchema];

  @Field(() => MonthlyStatsSchema, { nullable: true })
  monthlyStats?: MonthlyStatsSchema;
}
