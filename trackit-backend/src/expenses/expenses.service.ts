import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Expense } from './expense.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

export interface CategorySummary {
  category: string;
  total: number;
  count: number;
  percentage: number;
}

export interface AnalyticsResult {
  totalSpent: number;
  transactionCount: number;
  topCategory: string;
  byCategory: CategorySummary[];
}

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expensesRepository: Repository<Expense>,
  ) {}

  async create(createExpenseDto: CreateExpenseDto): Promise<Expense> {
    const expense = this.expensesRepository.create(createExpenseDto);
    return this.expensesRepository.save(expense);
  }

  async findAll(): Promise<Expense[]> {
    return this.expensesRepository.find({
      order: { date: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Expense> {
    const expense = await this.expensesRepository.findOne({ where: { id } });
    if (!expense) {
      throw new NotFoundException(`Expense with ID "${id}" not found`);
    }
    return expense;
  }

  async update(id: string, updateExpenseDto: UpdateExpenseDto): Promise<Expense> {
    const expense = await this.findOne(id);
    Object.assign(expense, updateExpenseDto);
    return this.expensesRepository.save(expense);
  }

  async remove(id: string): Promise<{ message: string }> {
    const expense = await this.findOne(id);
    await this.expensesRepository.remove(expense);
    return { message: `Expense "${id}" deleted successfully` };
  }

  async getAnalytics(): Promise<AnalyticsResult> {
    const expenses = await this.expensesRepository.find();

    if (expenses.length === 0) {
      return {
        totalSpent: 0,
        transactionCount: 0,
        topCategory: 'N/A',
        byCategory: [],
      };
    }

    // Aggregate spending by category using reduce
    const categoryMap = expenses.reduce<Record<string, { total: number; count: number }>>(
      (acc, expense) => {
        const amount = Number(expense.amount);
        if (!acc[expense.category]) {
          acc[expense.category] = { total: 0, count: 0 };
        }
        acc[expense.category].total = Number((acc[expense.category].total + amount).toFixed(2));
        acc[expense.category].count += 1;
        return acc;
      },
      {},
    );

    const totalSpent = Number(
      expenses.reduce((sum, e) => sum + Number(e.amount), 0).toFixed(2),
    );

    const byCategory: CategorySummary[] = Object.entries(categoryMap)
      .map(([category, { total, count }]) => ({
        category,
        total,
        count,
        percentage: totalSpent > 0 ? Number(((total / totalSpent) * 100).toFixed(1)) : 0,
      }))
      .sort((a, b) => b.total - a.total);

    const topCategory = byCategory.length > 0 ? byCategory[0].category : 'N/A';

    return {
      totalSpent,
      transactionCount: expenses.length,
      topCategory,
      byCategory,
    };
  }
}
