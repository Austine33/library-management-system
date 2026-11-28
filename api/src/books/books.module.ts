import { Module } from '@nestjs/common';
import { BooksController } from './books.controller.js';
import { BooksService } from './books.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule], // gives access to RolesGuard
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}