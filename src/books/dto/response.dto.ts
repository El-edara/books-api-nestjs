export class BookResponseDto {
  id: number;
  title: string;
  author: string;
  description?: string;
  createDate: Date;
}

export class PaginatedBooksResponseDto {
  data: BookResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
