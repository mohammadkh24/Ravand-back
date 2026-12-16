import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from 'src/modules/user/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthMessages } from 'src/common/enums/messages.enum';
import { UserRole } from '../user/enums/user-role.enum';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException(AuthMessages.EMAIL_ALREADY_EXISTS);
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const savedUser = await this.userRepository.manager.transaction(
      async (manager) => {
        await manager.query('LOCK TABLE "users" IN SHARE ROW EXCLUSIVE MODE');

        const userRepository = manager.getRepository(User);

        const usersCount = await userRepository.count();

        const user = userRepository.create({
          email: dto.email,
          passwordHash,
          role: usersCount === 0 ? UserRole.ADMIN : UserRole.USER,
        });

        return userRepository.save(user);
      },
    );

    const accessToken = await this.generateToken(
      savedUser.id,
      savedUser.email,
      savedUser.role,
    );

    return {
      message: AuthMessages.REGISTER_SUCCESS,
      data: {
        accessToken,
        user: {
          id: savedUser.id,
          email: savedUser.email,
          role: savedUser.role,
        },
      },
    };
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email: dto.email })
      .getOne();

    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException(AuthMessages.INVALID_CREDENTIALS);
    }

    const accessToken = await this.generateToken(
      user.id,
      user.email,
      user.role,
    );

    return {
      message: AuthMessages.LOGIN_SUCCESS,
      data: {
        accessToken,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      },
    };
  }

  async getProfile(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException(AuthMessages.UNAUTHORIZED);
    }

    return { data: user };
  }

  private generateToken(userId: string, email: string, role: UserRole) {
    return this.jwtService.signAsync({
      sub: userId,
      email,
      role,
    });
  }
}
