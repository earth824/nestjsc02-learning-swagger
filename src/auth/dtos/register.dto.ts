import { ApiProperty, ApiPropertyOptional, ApiSchema } from '@nestjs/swagger';

@ApiSchema({
  description: 'User information to create a new account'
})
export class RegisterDto {
  @ApiProperty({
    example: 'admin',
    description: 'email address to registerd'
  })
  username: string;

  @ApiProperty()
  password: string;

  @ApiPropertyOptional({
    default: 20
  })
  age: number;

  @ApiProperty({
    enum: ['M', 'F']
  })
  gender: 'M' | 'F';

  @ApiProperty({ type: [String] })
  phone: string[];
}
