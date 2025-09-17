import { ConfigService } from '@nestjs/config';
import { DataSourceOptions } from 'typeorm';

export const getDbConfig = (
  configService: ConfigService,
): DataSourceOptions => ({
  type: 'postgres',
  url: configService.get<string>('DB_URL'),
  entities: [__dirname + '/**/*.entity.{ts,js}'],
  synchronize: true,
});
