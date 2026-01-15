import { IsString, IsNotEmpty, IsNumber, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMessageDto {
  @ApiProperty({ example: 'JohnDoe', description: 'Username of the message sender' })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(100)
  username: string;

  @ApiProperty({ example: 'Hello everyone!', description: 'The message content' })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(1000)
  content: string;

  @ApiProperty({ example: 1, description: 'The ID of the room where the message is being sent' })
  @IsNumber()
  roomId: number;
}