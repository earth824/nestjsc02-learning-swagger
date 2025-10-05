import {
  applyDecorators,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiOkResponse,
  ApiOperation
} from '@nestjs/swagger';
import { ApiRegister } from 'src/auth/decorators/swaggers/api-register.decorator';
import { RegisterDto } from 'src/auth/dtos/register.dto';
import { UserQueryDto } from 'src/auth/dtos/user-query.dto';
import { UserDto } from 'src/auth/dtos/user.dto';
import { UuidDto } from 'src/auth/dtos/uuid.dto';

@Controller('auth')
export class AuthController {
  @ApiRegister()
  @Post('register')
  register(@Body() registerDto: RegisterDto) {}

  @ApiBearerAuth()
  @ApiOkResponse({ description: 'success operation', type: UserDto })
  @Get(':id')
  findById(@Param() uuidDto: UuidDto, @Query() query: UserQueryDto) {}
}
