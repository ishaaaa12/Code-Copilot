import { IsString, IsEmail, IsOptional } from 'class-validator';
export class OAuthSignupDto{

    @IsString()
    provider:'google'|'github'

    @IsString()
    providerUserId:string;

    @IsEmail()
    email:string;

    @IsString()
    username:string;

    @IsOptional()
    @IsString()
    fullName:string;

    @IsOptional()
    @IsString()
    accessToken:string;

    @IsOptional()
    @IsString()
    refreshToken:string
}