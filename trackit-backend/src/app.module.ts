import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpensesModule } from './expenses/expenses.module';
import { Expense } from './expenses/expense.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Expense],
      synchronize: true, // Auto-create/update tables in dev — disable in production
      logging: false,
    }),
    ExpensesModule,
  ],
})
export class AppModule {}
