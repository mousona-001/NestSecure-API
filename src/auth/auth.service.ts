import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUserDto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/loginUser.dto';
import { Role } from 'src/user/user.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async registerUser(registerUserDto: RegisterDto) {
    // Logic for register
    /* 
    1. check if email already exists ✅
    2. Hash the password ✅
    3. store the user into db ✅
    4. generate jwt token ✅
    5. send token in response ✅
    */
    const saltRounds = 10;
    const hash = await bcrypt.hash(registerUserDto.password, saltRounds);

    const user = await this.userService.createUser({
      ...registerUserDto,
      password: hash,
    });

    // todo: remove role admin from here. right now it is only for testing

    const payload = { sub: user._id, role: 'admin' };
    const token = await this.jwtService.signAsync(payload);
    return token;
  }

  async loginUser(loginUserDto: LoginDto) {
    // Logic for login
    /*
    1. Find user by email
    2. Compare provided password with stored hashed password
    3. If valid, generate JWT token
    4. If invalid, throw authentication error
    */

    const user = await this.userService.findByEmail(loginUserDto.email);

    if (!user) {
      throw new UnauthorizedException('Incorrect email');
    }

    const isPasswordValid = await bcrypt.compare(
      loginUserDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Incorrect password');
    }

    const payload = { sub: user._id };
    const token = await this.jwtService.signAsync(payload);
    return token;
  }
}
