import { IsString } from 'class-validator';
export class LocalLoginDto{
    @IsString()
    identifier:string;

    @IsString()
    password:string
}

