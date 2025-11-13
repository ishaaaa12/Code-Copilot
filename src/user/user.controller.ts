import { Body, Controller, Get, Param, Patch, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdatePreferencesDto } from './dto/update-preferences.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id/profile')
  getProfile(@Param('id', ParseIntPipe) id: number) {
    return this.userService.getProfile(id);
  }

  @Patch(':id/profile')
  updateProfile(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePreferencesDto,
  ) {
    return this.userService.updateProfile(id, dto);
  }
}


