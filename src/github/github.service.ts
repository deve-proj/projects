import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { firstValueFrom } from "rxjs";

@Injectable()
export class GithubService
{

    private readonly baseUrl = "https://api.github.com";
    private readonly token : string;

    constructor(private http : HttpService)
    {

    }

    async getMembersAmount(repoUrl : string)
    {
        try
        {
            const repo  = this.parseRepoUrl(repoUrl)

            const result = await firstValueFrom(this.http.get(`${this.baseUrl}/repos/deve-proj/${repo}/contributors`))

            return result.data.length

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
            const repo  = this.parseRepoUrl(repoUrl)

            const result = await firstValueFrom(this.http.get(`${this.baseUrl}/repos/deve-proj/${repo}`))

            return result.data

        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    async getLanguages(repoUrl : string)
    {
        try
        {
            const repo  = this.parseRepoUrl(repoUrl)

            const result = await firstValueFrom(this.http.get(`${this.baseUrl}/repos/deve-proj/${repo}/languages`))

            return result.data
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    async getLogoUrl(repoUrl : string)
    {
        try
        {
            const repo  = this.parseRepoUrl(repoUrl)

            const result = await firstValueFrom(this.http.get(`${this.baseUrl}/repos/deve-proj/${repo}/contributors`))

            return result.data.length
        }
        catch(e)
        {
            throw new Error(e)
        }
    }

    private parseRepoUrl(repoUrl : string)
    {
        const match = repoUrl.match(/github\.com[:/](.+?)\/(.+?)(?:\.git)?$/);

        if (!match) {
            throw new Error('Invalid GitHub URL');
        }

        return match[2];
    }
}