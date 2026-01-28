import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUserDto';
import { LoginDto } from './dto/loginUser.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerUserDto: RegisterDto) {
    const token = await this.authService.registerUser(registerUserDto);
    return { access_token: token };
  }

  @Post('login')
  async login(@Body() loginUserDto: LoginDto) {
    const token = await this.authService.loginUser(loginUserDto);
    return { access_token: token };
  }
}
