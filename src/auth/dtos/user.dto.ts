import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty({ example: 'aaaaaa' })
  id: string;
  @ApiProperty({ example: 'john' })
  username: string;
}
