import { Client, Databases, Storage } from "appwrite";
import conf from "../../conf";
import { nanoid } from "@reduxjs/toolkit";

export class Service{
    client;
    storage;
    databases;
    constructor(){
        this.client =new Client()
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId)
        this.storage = new Storage(this.client)
        this.databases = new Databases(this.client)
    }
    async CreatePost(slug,{TITLE,CONTENT,FEATUREDIMAGE,STATUS,USERID}){
        try {
            return await this.databases.createDocument(
                slug,
                conf.appwriteCollectionId,
                conf.appwriteDatabaseId,
                {
                    TITLE,CONTENT,FEATUREDIMAGE,STATUS,USERID
                }
            )
        } catch (error) {
            console.log(error) 
        }
    }
    async UpdatePost(slug,{TITLE,CONTENT,FEATUREDIMAGE,STATUS}){
        try {
            return await this.databases.updateDocument(
                slug,conf.appwriteCollectionId,conf.appwriteDatabaseId,
                {
                    TITLE,CONTENT,FEATUREDIMAGE,STATUS
                }
            )
        } catch (error) {
            console.log(error)
        }
    }
    async DeletePost(slug){
        try {
            await this.databases.deleteDocument(
               slug,conf.appwriteCollectionId,conf.appwriteDatabaseId
            )
            return true ;
        } catch (error) {
            console.log(error);
            return false 
        }
    }
    async GetPost(slug){
        try {
            return await this.databases.getDocument(
                slug,conf.appwriteDatabaseId,conf.appwriteCollectionId
            )
        } catch (error) {
            console.log(error)
            return false 
        }
    }
    async GetPosts(queries=[Query.equal("status","active")]){
        try {

            return await this.databases.listDocuments(
                conf.appwriteCollectionId,conf.appwriteDatabaseId,
                queries
            )
        } catch (error) {
            console.log(error)
            return false
        }
    }
    async UploadFile(file){
        try {
            await this.storage.createFile(
                file,conf.appwriteBucketId,nanoid()
            )
        } catch (error) {
            console.log(error)
            return false
        }
    }
    async DeleteFile(fileID){
        try {
           await this.databases.deleteFile(
            conf.this.databases.appwriteBucketId,fileID
           )
           return true
        } 
        
        catch (error) {
            console.log(error)
            return false 
        }
    }
    GetFilePreview(fileID){
        return this.storage.getFilePreview(
            FileID,
            conf.appwriteBucketId
        )
    }
    
}
let service = new Service()
export default service