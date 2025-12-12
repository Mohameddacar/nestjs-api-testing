import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Ali Abdi',
      email: 'aliabdi@gmail.com',
      role: 'INTERN',
    },
    {
      id: 2,
      name: 'Ismail Geedi',
      email: 'ismailgeedi@gmail.com',
      role: 'ENGINEER',
    },
    {
      id: 3,
      name: 'Sahra Abdi',
      email: 'sahraabdi@gmail.com',
      role: 'ENGINEER',
    },
    {
      id: 4,
      name: 'Khadijo Dahir',
      email: 'khadijodahir@gmail.com',
      role: 'ADMIN',
    },
    {
      id: 5,
      name: 'Sumayo Haji',
      email: 'sumayohaji@gmail.com',
      role: 'INTERN',
    },
  ];
  findAll(role?: 'INTERN' | 'EMPLOYEE' | 'ADMIN') {
    if (role) {
      const roleArray =  this.users.filter((user) => user.role === role);
      if(roleArray.length === 0){
        throw new NotFoundException(`No users with role ${role} found`);
      }
      return roleArray;
    }
    return this.users;
  }
  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;

  }

  create(createUserDto: CreateUserDto) {
    const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id);

    const newUser = {
      id: usersByHighestId[0].id + 1,
      ...createUserDto,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(
    id: number,
    updateUserDto: UpdateUserDto
    ) {
    this.users = this.users.map(user => {
        if (user.id === id) {
        return { ...user, ...updateUserDto };
        }
        return user;
    });

    return this.findOne(id);
    }

    delete(id: number) {
    const removedUser = this.findOne(id);

    this.users = this.users.filter(user => user.id !== id);

    return removedUser;
    }

}


