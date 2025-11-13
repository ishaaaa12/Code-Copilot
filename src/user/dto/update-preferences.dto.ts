import { IsOptional, IsString, IsObject } from 'class-validator';

export class UpdatePreferencesDto {
  @IsOptional()
  @IsString()
  goal?: string;

  @IsOptional()
  @IsObject()
  preferences?: Record<string, any>;

  @IsOptional()
  @IsString()
  githubUsername?: string;

  @IsOptional()
  @IsString()
  leetcodeUsername?: string;

  @IsOptional()
  @IsString()
  codechefUsername?: string;
}


