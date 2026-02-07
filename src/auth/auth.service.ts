import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async register(dto: RegisterDto) {
    const { email, password, username } = dto;
    const existing = await this.userService.findByEmail(email);

    if (existing) {
      throw new BadRequestException('El correo electrónico ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.userService.create({
      username,
      email,
      password: hashedPassword,
    });

    await this.userRepo.save(user);

    return {
      user: user,
      token: this.getJwtToken({
        email: user.email,
        id: user.id,
      }),
    };
  }

  async login(dto: LoginDto) {
    const { email, password } = dto;
    const user = await this.validateUser(email, password);
    const payload = { id: user.id, email: user.email };
    return {
      user,
      token: this.jwtService.sign(payload),
    };
  }

  async checkStatus(userRequest: { id: number; email: string }) {
    const user = await this.userService.findById(userRequest.id);
    return {
      user,
      token: this.getJwtToken({
        email: user.email,
        id: user.id,
      }),
    };
  }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.userService.findByEmail(email);

    if (!user) {
      throw new BadRequestException('Usuario no encontrado');
    }

    if (user && (await bcrypt.compare(password, user.password))) {
      return user;
    }

    throw new UnauthorizedException('Credenciales incorrectas');
  }

  getJwtToken(payload: { id: number; email: string }) {
    return this.jwtService.sign(payload);
  }
}
