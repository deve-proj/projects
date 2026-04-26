import { IsString } from "class-validator";

export class DeleteProjectDto
{
    @IsString()
    owner_id : string

    @IsString()
    project_id : string
}