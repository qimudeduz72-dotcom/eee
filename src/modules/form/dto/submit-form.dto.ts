import { IsString, IsEmail, IsNotEmpty, MaxLength } from 'class-validator';

export class SubmitFormDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsString()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  message: string;

}