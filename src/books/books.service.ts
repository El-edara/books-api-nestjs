import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entity/books.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookResponseDto, PaginatedBooksResponseDto } from './dto/response.dto';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book) private readonly bookRepo: Repository<Book>,
  ) {}

  async create(dto: CreateBookDto) {
    const book = this.bookRepo.create(dto);
    return await this.bookRepo.save(book);
  }

  async findAll(
    page = 1,
    limit = 10,
    search?: string,
    sort: keyof Book = 'createDate',
    order: 'ASC' | 'DESC' = 'ASC',
  ): Promise<PaginatedBooksResponseDto> {
    const query = this.bookRepo.createQueryBuilder('book');

    // Search
    if (search) {
      query.where(`book.title ILIKE :search OR book.author ILIKE :search`, {
        search: `%${search}%`,
      });
    }

    // Sort
    query.orderBy(`book.${sort}`, order);

    // Pagination
    query.skip((page - 1) * limit).take(limit);

    const [data, total] = await query.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<BookResponseDto> {
    const book = await this.bookRepo.findOneBy({ id });
    if (!book) throw new NotFoundException(`Book #${id} not found`);
    return book;
  }

  async update(id: number, dto: UpdateBookDto) {
    const book = await this.findOne(id);
    Object.assign(book, dto);
    return await this.bookRepo.save(book);
  }

  async remove(id: number): Promise<BookResponseDto> {
    const book = await this.bookRepo.findOneBy({ id });
    if (!book) throw new NotFoundException(`Book #${id} not found`);
    await this.bookRepo.remove(book);
    return book;
  }
}
