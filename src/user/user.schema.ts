import { ObjectType, Field, Float } from '@nestjs/graphql';

@ObjectType()
export class UserSchema {
  @Field()
  id?: number;

  @Field()
  name?: string;
}
