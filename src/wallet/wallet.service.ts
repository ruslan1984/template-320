import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { type User } from '../generated/prisma/client.js';
import { round } from '@/helpers/math.js';

@Injectable()
export class WalletService {
  constructor(private prisma: PrismaService) {}

  async card(id: number): Promise<User | null> {
    const data = await this.prisma.user.findUnique({
      select: {
        id: true,
        name: true,
        accounts: {
          select: {
            id: true,
            userId: true,
            currency: true,
            outgoing: true,
            incoming: true,
          },
        },
      },
      where: { id },
    });

    if (!data) return null;
    const accounts = data?.accounts.map((item) => {
      const incomingAmount = +item.incoming
        .reduce((cur, next) => {
          if (next.status === 'COMPLETED') {
            cur += Number(next.amount.toFixed(2));
          }
          return cur;
        }, 0)
        .toFixed(2);

      const outgoingAmount = +item.outgoing
        .reduce((cur, next) => {
          if (next.status === 'COMPLETED') {
            cur += Number(next.amount.toFixed(2));
          }
          return cur;
        }, 0)
        .toFixed(2);

      const outgoingAmountHeld = +item.outgoing
        .reduce((cur, next) => {
          if (next.status === 'HELD') {
            cur += Number(next.amount.toFixed(2));
          }
          return cur;
        }, 0)
        .toFixed(2);
      const balance = +(incomingAmount - outgoingAmount).toFixed(2);
      const balanceWithHeld = +(balance - outgoingAmountHeld).toFixed(2);
      const available = balanceWithHeld >= 0 ? balanceWithHeld : 0;

      return {
        ...item,
        transactions: { incoming: item.incoming, outgoing: item.outgoing },
        available,
        balance,
      };
    });

    // Calculate monthly stats
    const now = new Date();
    const month = now.getFullYear() + '-' + (now.getMonth() + 1);

    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const dataMonth = await this.prisma.user.findUnique({
      select: {
        id: true,
        accounts: {
          select: {
            id: true,
            currency: true,
            outgoing: {
              select: {
                id: true,
                status: true,
                amount: true,
                createdAt: true,
              },
              where: {
                createdAt: {
                  gte: firstDayOfMonth,
                  lte: lastDayOfMonth,
                },
              },
            },
            incoming: {
              select: {
                id: true,
                status: true,
                amount: true,
                createdAt: true,
              },
              where: {
                createdAt: {
                  gte: firstDayOfMonth,
                  lte: lastDayOfMonth,
                },
              },
            },
          },
        },
      },
      where: {
        id,
      },
    });

    const accountsMonth = dataMonth?.accounts.map((item) => {
      const income =
        item.incoming.reduce((cur, next) => {
          if (next.status === 'COMPLETED') {
            cur += Number(next.amount.toFixed(2));
          }
          return cur;
        }, 0) || 0;

      const expense =
        item.outgoing.reduce((cur, next) => {
          if (next.status === 'COMPLETED') {
            cur += Number(next.amount.toFixed(2));
          }
          return cur;
        }, 0) || 0;

      const count = round(income - expense);

      return {
        ...item,
        income,
        expense,
        count,
      };
    });

    const monthlyStats = {
      month,
      accounts: accountsMonth,
    };
    const newData = { ...data, accounts, monthlyStats };
    return newData;
  }
}
