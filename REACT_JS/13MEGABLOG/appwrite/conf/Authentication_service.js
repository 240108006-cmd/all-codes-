import {Client,Account} from "appwrite"
import {nanoid} from "@reduxjs/toolkit"

export class AuthService{
            client;
            account;
            constructor(){
                this.client = new Client()
                .setEndpoint(conf.appwriteUrl)
                .setProject(conf.appwriteProjectId)
                this.account = new Account(this.client)
            }
            async CreateAccount({email,password,name}){
                try {
                    let userAccount = await this.account.create(nanoid(),email,password,name)
                    if(username){
                        return this.login({email,password })
                    }
                    else{
                        return userAccount
                    }
                } catch (error) {
                    throw error
                }
            }
            async Login({email,password}){
                try {
                    return await this.account.createEmailPasswordSession(email,password)
                } catch (error) {
                    throw error
                }
            }
            async GetCurrentUser(){
                try {
                    return this.account.get()
                } catch (error) {
                    console.log(error)
                }
                return null 
            }
            async Logout(){
                try {
                    return this.account.deleteSessions()
                } catch (error) {
                    console.log(error)
                }
                
            }

}
let authService = new AuthService()
export default authService