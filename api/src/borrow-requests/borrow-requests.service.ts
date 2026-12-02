import { Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

const LOAN_DAYS = 14;
const FINE_PER_DAY = 10; // currency units per late day

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const ids = [...new Set(dto.bookIds)]; // remove duplicates
    const books = await this.prisma.book.findMany({ where: { id: { in: ids } } });
    if (books.length !== ids.length) {
      throw new NotFoundException('One or more books were not found');
    }
    // one request per book, created together
    return this.prisma.$transaction(
      ids.map((bookId) =>
        this.prisma.borrowRequest.create({ data: { userId, bookId }, include: { book: true } }),
      ),
    );
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { id: 'desc' },
    });
  }

  findAll(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : {},
      include: { book: true, user: { select: { id: true, email: true, name: true } } },
      orderBy: { id: 'desc' },
    });
  }

  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException(`Borrow request ${id} not found`);

    const data: { status: BorrowStatus; dueDate?: Date; returnedAt?: Date; fineAmount?: number } = {
      status: dto.status,
    };

    if (dto.status === BorrowStatus.BORROWED) {
      const due = new Date();
      due.setDate(due.getDate() + LOAN_DAYS);
      data.dueDate = due;
    }

    if (dto.status === BorrowStatus.RETURNED) {
      const returnedAt = new Date();
      data.returnedAt = returnedAt;
      if (request.dueDate) {
        data.fineAmount = calculateFine(request.dueDate, returnedAt, FINE_PER_DAY);
      }
    }

    return this.prisma.borrowRequest.update({ where: { id }, data, include: { book: true } });
  }
}