import { Module } from "@nestjs/common";
import { Project, ProjectSchema } from "./schemas/project.schema";
import { MongooseModule } from "@nestjs/mongoose";
import { ProjectController } from "./project.controller";
import { ProjectService } from "./project.service";
import { MinioService } from "src/minio/minio.service";
import { GithubModule } from "src/github/github.module";

@Module({
    imports: [MongooseModule.forFeature([{ name: Project.name, schema: ProjectSchema }]), GithubModule],
    controllers: [ProjectController],
    providers: [ProjectService, MinioService]
})

export class ProjectModule {}