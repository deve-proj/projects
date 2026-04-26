import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { type Date, Document, HydratedDocument } from "mongoose";

@Schema({ versionKey: false })
export class Project
{
    @Prop({ required: true })
    name : string

    @Prop({ required: true })
    owner_name : string

    @Prop({ required: true })
    owner_id : string

    @Prop({ default: "active", required: false })
    status : string

    @Prop({ default: "", required: false })
    logo_url : string

    @Prop({ required: false })
    members_amount : number

    @Prop({ required: false, type: Date, default: Date.now() })
    created_at : Date

    @Prop({ required: true })
    description : string

    @Prop({ required: true })
    github_url : string
}

export type ProjectDocument = HydratedDocument<Project>

export const ProjectSchema = SchemaFactory.createForClass(Project);