import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { AppResolver } from './app.resolver.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { WalletResolver } from './wallet/wallet.resolver.js';
import { WalletService } from './wallet/wallet.service.js';
import { TransactionResolver } from './transaction/transaction.resolver.js';
import { TransactionService } from './transaction/transaction.service.js';
import { UserResolver } from './user/user.resolver.js';
import { UserService } from './user/user.service.js';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      buildSchemaOptions: {
        numberScalarMode: 'integer',
      },
    }),

    PrismaModule,
  ],
  providers: [
    AppResolver,
    WalletResolver,
    WalletService,
    TransactionResolver,
    TransactionService,
    UserResolver,
    UserService,
  ],
})
export class AppModule {}
