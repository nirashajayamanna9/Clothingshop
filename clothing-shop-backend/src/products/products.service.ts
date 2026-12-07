import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class ProductsService {
    constructor(private readonly databaseService: DatabaseService) {}

    async findAll() {
        const result = await this.databaseService.query(
        'SELECT * FROM products ORDER BY id ASC',
        );

        return result.rows;
    }

    async findOne(id: number) {
        const result = await this.databaseService.query(
        'SELECT * FROM products WHERE id = $1',
        [id],
        );

        return result.rows[0] ?? null;
    }
}

