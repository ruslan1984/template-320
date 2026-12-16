import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { type User } from '../generated/prisma/client.js';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async list(name: string): Promise<User[] | null> {
    return await this.prisma.user.findMany({
      where: { name: { contains: name } },
    });
  }
}
