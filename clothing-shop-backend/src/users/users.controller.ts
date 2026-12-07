import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Post, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}
    
      @Get()
      findAll() {
        return this.usersService.findAll();
      }
    
      @Get(':customer_id')
      async findOne(@Param('customer_id', ParseIntPipe) id: number) {
        const user = await this.usersService.findOne(id);
    
        if (!user) {
          throw new NotFoundException('Product not found');
        }
    
        return user;
      }

      @Post()
      CreateUser(@Body() user: any){
        return this.usersService.createUser(user);
      }

      @Post('login')
    async login(@Body() user: any) {

        const customer = await this.usersService.loginUser(user);

        if (!customer) {
            throw new UnauthorizedException(
                'Invalid email or password'
            );
        }

        return {
            message: 'Login successful',
            customer: customer
        };
    }
}
