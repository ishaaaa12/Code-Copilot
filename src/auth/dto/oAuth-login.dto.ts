import { IsString, IsEmail, IsOptional } from 'class-validator';
export class OAuthLoginDto{
    @IsString()
    provider:'google'|'github'

    @IsString()
    providerUserId:string;

    @IsEmail()
    email:string;

    @IsOptional()
    @IsString()
    accessToken:string;

    @IsOptional()
    @IsString()
    refreshToken:string
}