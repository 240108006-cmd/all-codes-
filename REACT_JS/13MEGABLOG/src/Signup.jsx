import React from 'react'
import { useForm } from 'react-hook-form'
import Logo from '../components/Header/logo'
import authService from '../appwrite/conf/Authentication_service'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
function Signup() {
    let {register,handleSubmit} =useForm()
    let [error,setError] = useState("")
    let dispatch = useDispatch()
    let navigate = useNavigate()
    let signup = async function (data){
        try{
            let createaccount = await authService.CreateAccount(data)
            if(createaccount){
                let getuser = await authService.GetCurrentUser(data)
                if (getuser){
                    dispatch(Login(getuser))
                }
                navigate("/")
            }
        }
        catch (error){
            setError(error.msg)
        }
    }

  return (
    <form onSubmit={handleSubmit(signup)}>
        <div>
            <Logo width='70px' />
            <h2> Sign up to the account</h2>

            <h3>Already have an account </h3>
            <Link to="/login">SignIn</Link>

            {error && <p>{error}</p>}

            <Input label="Email :" type="Email" placeholder ="Enter Email"
            {...register("Email",{
                required:true,
                validate:{
                    matchPattern:(value)=>(
                        /^([\w\.\-_]+)?\w+@[\w-_]+(\.\w+){1,}$/igm.test(value) || "Email Address Must Be Valid "
                    )
                }
            })}    />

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
    </form>
  )
}

export default Signup