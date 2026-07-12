import { useForm } from "react-hook-form";
import React, { useState } from 'react'
import Input from "./Input";
import Button from "./Button";
import authService, { AuthService } from "../appwrite/conf/Authentication_service";
import { useDispatch } from "react-redux";
import { Login } from "../redux/authslice";
import { useNavigate } from "react-router-dom";
function Login() {
    let {register,handleSubmit} = useForm()
    let [Error,setError]=useState("")
    let dispatch = useDispatch()
    let navigate = useNavigate()
    let login = async function(data){
        try{
            let loginsession = await authService.Login(data)
            if(loginsession){
                let userdata = await authService.GetCurrentUser()
                if (userdata){
                    dispatch(Login())
                    navigate("/")
                }
            }
        }
        catch(error){
            setError(error.message)
        }
    }

  return (
    <> 
    <form onSubmit={handleSubmit(login)}>
        <div>
            <div>
                <span>
                    <Logo width="100%"/>
                </span>
            </div>
            <h2>Sign in to your account</h2>
            <p>
                Don&apos;t have any account?&nbsp;
                <Link
                    to="/signup"
                    className="font-medium text-primary transition-all duration-200 hover:underline"
                >
                    Sign Up
                </Link>
            </p>
            {Error && <p>{Error}</p>}
            <div>
                <Input label ="Email :" placeholder="Enter Email" type="Email" 
                {...register("Email",{
                    required: true,
                    validate :{
                        matchPatern :(value)=>(
                            /^([\w\.\-_]+)?\w+@[\w-_]+(\.\w+){1,}$/igm.test(value) || "Email Address Must Be Valid "
                        )
                    }
                })}  />

                <Input label= "Password :" placeholder="Enter Password "
                {...register("Password",{
                    required:true,
                    validate: {
                        matchPattern:(value)=>(
                        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm.test(value) || "- at least 8 character must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number Can contain special characters"
                    )
                    }               
                })} /> 

                <Button type="submit" >Log in</Button>
            </div>


        </div>
    </form>
    </>
  )
}

export default Login