import { IsString, MinLength, IsEmail } from 'class-validator';
export class LocalSignUpDto {

    @IsEmail()
    email:string 

    @IsString()
    fullName:string

    @IsString()
    username:string 

    @IsString()
    @MinLength(8)
    password:string;
}