import { Body, Controller, Delete, Get, HttpException, HttpStatus, Post, Put, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ProjectService } from './project.service';
import { createProjectDto } from './dto/createProject.dto';
import { DeleteProjectDto } from './dto/deleteProject.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

@Controller()
export class ProjectController
{

    constructor(private projectService : ProjectService)
    {
        
    }

    @Get("/projects/info")
    async getProjectInfo(@Body() body : {repoUrl : string})
    {
        try
        {
            return await this.projectService.getCommonInfo(body.repoUrl)
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    @Get("/projects")
    async getProjects()
    {
        try
        {
            return await this.projectService.getProjects()
        }
        catch(e)
        {
            throw new HttpException("Failed to fetch projects", HttpStatus.BAD_REQUEST)
        }
    }

    @Post("/projects")
    @UseInterceptors(FileInterceptor('logo'))
    async createProject(@Body() body : any, @UploadedFile() file : Express.Multer.File)
    {
        try
        {
            let projectData = plainToInstance(createProjectDto, JSON.parse(JSON.parse(body.projectData)))

            if((await validate(projectData)).length > 0)
                throw new HttpException("Не валидные данные проекта", HttpStatus.BAD_REQUEST)


            await this.projectService.createProject(projectData, file)

            return "Проект успешно зарегистрирован"
        }
        catch(e)
        {
            throw new HttpException(`Ошибка регистрации проекта: ${e}`, HttpStatus.BAD_REQUEST)
        }
    }

    @Delete("/projects")
    async deleteProject(@Body() deleteData : DeleteProjectDto)
    {
        try
        {
            await this.projectService.deleteProject(deleteData)
        }
        catch(e)
        {
            throw new HttpException("Ошибка удаления проекта", HttpStatus.BAD_REQUEST)
        }
    }

    @Put("/projects")
    async updateProject(@Body() projectData : createProjectDto & {id : string})
    {
        try
        {
            await this.projectService.updateProject(projectData)
        }
        catch(e)
        {
            throw new HttpException("Ошибка обновления проекта", HttpStatus.BAD_REQUEST)
        }
    }

}