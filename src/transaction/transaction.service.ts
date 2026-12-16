import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { type TransactionStatus } from '../generated/prisma/client.js';
@Injectable()
export class TransactionService {
  constructor(private prisma: PrismaService) {}

  async incoming(accountTo: number, amount: number) {
    const status: TransactionStatus = 'COMPLETED';

    return await this.prisma.transaction.create({
      data: {
        amount,
        status,
        createdAt: new Date(),
        accountTo: {
          connect: {
            id: accountTo,
          },
        },
      },
    });
  }

  async outgoing(accountFrom: number, amount: number) {
    const status: TransactionStatus = 'COMPLETED';

    return await this.prisma.transaction.create({
      data: {
        amount,
        status,
        createdAt: new Date(),
        accountFrom: {
          connect: {
            id: accountFrom,
          },
        },
      },
    });
  }

  async move(accountFrom: number, accountTo: number, amount: number) {
    let status: TransactionStatus = 'COMPLETED';
    let error = '';
    if (accountFrom === accountTo) {
      status = 'FAILED';
      error = 'Cannot move funds to the same account.';
    }

    const accountFromCurrency = await this.prisma.account.findUnique({
      select: {
        currency: true,
      },
      where: { id: accountFrom },
    });
    const accountToCurrency = await this.prisma.account.findUnique({
      select: {
        currency: true,
      },
      where: { id: accountTo },
    });

    if (
      !accountFromCurrency ||
      !accountToCurrency ||
      accountFromCurrency.currency !== accountToCurrency.currency
    ) {
      status = 'FAILED';
      error = 'Transaction failed due to currency mismatch.';
    }

    const transaction = await this.prisma.transaction.create({
      data: {
        amount,
        status,
        createdAt: new Date(),
        accountFrom: {
          connect: {
            id: accountFrom,
          },
        },
        accountTo: {
          connect: {
            id: accountTo,
          },
        },
      },
    });

    if (status === 'FAILED') {
      throw new Error(error);
    }
    return transaction;
  }
}
