import { Body, Controller, Delete, Get, Param, ParseIntPipe,ValidationPipe, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}
   @Get() // Retrieve a list of users or /user role value
   findAll(@Query('role')role?:'INTERN'|'EMPLOYEE' |'ADMIN') {
       return this.usersService.findAll(role);
   }
   @Get(':id') // Retrieve a specific user by ID
   findOne(@Param('id',ParseIntPipe) id: number) {
       return this.usersService.findOne(id);
   }
   @Get('interns') // Retrieve a list of interns
   findInterns() {
       return this.usersService.findAll('INTERN');
   }

   @Post() //POST /users - Create a new user
    create(@Body(ValidationPipe) createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto);
    }

    @Patch(':id') // PATCH /users/:id - Update an existing user by ID
   update(@Param('id', ParseIntPipe) id: number, @Body(ValidationPipe) updateUserDto: UpdateUserDto) {
       return this.usersService.update(id, updateUserDto);
   }
   @Delete(':id') // Delete a user by ID
   delete(@Param('id', ParseIntPipe) id: number) {
       return this.usersService.delete(id);
   }
}