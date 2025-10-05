import { ApiProperty } from '@nestjs/swagger';

export class UuidDto {
  @ApiProperty({
    example: 'uuuisdsdsdsds',
    description: 'uuid of user'
  })
  id: string;
}
