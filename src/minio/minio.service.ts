import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as Minio from 'minio'

@Injectable()
export class MinioService
{
    private client : Minio.Client;

    constructor(private configService : ConfigService)
    {
        this.client = new Minio.Client({
            endPoint: this.configService.get<string>("MINIO_ENDPOINT", "localhost"),
            port: this.configService.get<number>("MINIO_PORT", 9000),
            useSSL: false,
            accessKey: this.configService.get<string>("MINIO_ACCESS_KEY", "minioadmin"),
            secretKey: this.configService.get<string>("MINIO_SECRET_KEY", "minioadmin"),
        })
    }

    async uploadFile(file : Express.Multer.File, project_id : string)
    {
        try
        {
            const objectName = `${project_id}/${file.originalname}`

            await this.client.putObject(
                "projects",
                objectName,
                file.buffer,
                file.size,
                {
                    "Content-Type": file.mimetype
                }
            )

            return objectName
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    async deleteFile(fileName : string)
    {
        try
        {
            await this.client.removeObject(
                "projects",
                fileName
            )
        }
        catch(e)
        {
            throw new Error(e)
        }
    }
}