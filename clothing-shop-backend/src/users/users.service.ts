import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class UsersService {
    constructor(private readonly databaseService: DatabaseService) {}
    
        async findAll() {
            const result = await this.databaseService.query(
            'SELECT * FROM customers ORDER BY customer_id ASC',
            );
    
            return result.rows;
        }
    
        async findOne(customer_id: number) {
            const result = await this.databaseService.query(
            'SELECT * FROM customers WHERE customer_id = $1',
            [customer_id],
            );
    
            return result.rows[0] ?? null;
        }

        async createUser(user: any) {

        const { name, email, password } = user;

        const result = await this.databaseService.query(
            `INSERT INTO customers
                (name, email, password)
             VALUES ($1, $2, $3)
             RETURNING customer_id, name, email`,
            [name, email, password]
        );

        return result.rows[0];
    }

    async loginUser(user: any) {

        const { email, password } = user;

        const result = await this.databaseService.query(
            `SELECT customer_id, name, email
            FROM customers
            WHERE email = $1 AND password = $2`,
            [email, password]
        );

        return result.rows[0] ?? null;
    }
}
