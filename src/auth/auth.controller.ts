import { LocalSignUpDto } from './dto/local-signup.dto';
import { Body, Controller, Delete, Get, Param, Patch, Post, UseInterceptors,  UseGuards, Request} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SuccessResponseInterceptor } from 'src/utils/success-response.interceptor';
import {LocalAuthGuard} from '../guards/local-auth.guard'
import {LocalLoginDto} from '../auth/dto/local-login.dto'
@Controller('auth')
@UseInterceptors(SuccessResponseInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('signup')
  signup(@Body() localSignupDto: LocalSignUpDto) {
    return this.authService.signup(localSignupDto);
  }

  @Post('login')
  @UseGuards(LocalAuthGuard)
  login(@Body() localLoginDto:LocalLoginDto, @Request() req){
    return this.authService.login(req.user)
  }

  // @Get()
  // findAll() {
  //   return this.authService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.authService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
  //   return this.authService.update(+id, updateAuthDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.authService.remove(+id);
  // }
}
