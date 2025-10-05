import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiOperation
} from '@nestjs/swagger';

export const ApiRegister = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Register a new user',
      description: 'Create new account with provided information'
    }),
    ApiBadRequestResponse({ description: 'invalid input' }),
    ApiConflictResponse({ description: 'username already in use' })
  );
