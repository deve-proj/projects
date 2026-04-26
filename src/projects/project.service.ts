import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { Model, Types } from 'mongoose';
import { createProjectDto } from './dto/createProject.dto';
import { DeleteProjectDto } from './dto/deleteProject.dto';
import { MinioService } from '../minio/minio.service';
import { GithubService } from 'src/github/github.service';

@Injectable()
export class ProjectService
{
    constructor(@InjectModel(Project.name) private projectModel : Model<ProjectDocument>, @Inject() private minio : MinioService, @Inject() private github : GithubService)
    {

    }

    async createProject(projectData : createProjectDto, file : Express.Multer.File)
    {   
        try
        {
            const objectId = new Types.ObjectId()

            const logoUrl = await this.minio.uploadFile(file, objectId.toString())

            await this.projectModel.insertOne({...projectData, _id: objectId, logo_url: logoUrl, members_amount: projectData.members_amount ? projectData.members_amount : await this.github.getMembersAmount(projectData.github_url)})
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    async getProjects()
    {
        try
        {
            return await this.projectModel.find()
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    async deleteProject(deleteData : DeleteProjectDto)
    {
        try
        {
            await this.projectModel.deleteOne({_id: deleteData.project_id, owner_id: deleteData.owner_id})
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    async updateProject(projectData : createProjectDto & {id : string})
    {
        try
        {
            await this.projectModel.updateOne({_id: projectData.id, owner_id: projectData.owner_id}, {"$set": projectData})
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    async getCommonInfo(repoUrl : string)
    {
        try
        {
            return await this.github.getLanguages(repoUrl)
        }
        catch(e)
        {
            throw new Error(e)
        }
    }
}
