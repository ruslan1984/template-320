import { ObjectType, Field, Float } from '@nestjs/graphql';

@ObjectType()
export class TransactionSchema {
  @Field({ nullable: true })
  id?: number;

  @Field(() => Float, { nullable: true })
  amount?: number;

  @Field({ nullable: true })
  createdAt?: Date;
}
