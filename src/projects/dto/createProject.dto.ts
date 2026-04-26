import { IsString, IsNumber, IsOptional,  } from "class-validator";

export class createProjectDto
{
    @IsString()
    name : string

    @IsString()
    owner_name : string

    @IsString()
    owner_id : string

    @IsOptional()
    @IsNumber()
    members_amount : number

    @IsString()
    description : string

    @IsString()
    github_url : string
}