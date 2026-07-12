import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import service, { Service } from '../appwrite/conf/config'
import { useSelector } from 'react-redux'
function Postform({post}) {
  let {register,handleSubmit,control,watch,getValues,setValue} =useForm({
    defaultValues:{
      title: post? post.title : "",
      content : post ? post.content : "",
      slug : post ? post.$id : "",
      status : post? post.status :""
    }
  })
  let navigate = useNavigate()
  let userData = useSelector(state => state.auth.userData)
  async function submit(data){
    if(post){
      let file = data? await service.UploadFile(data.image[0]) : null
      if(file){
        service.DeleteFile(post.FEATUREDIMAGE)
      }
      let dbPost = service.UpdatePost(post.$id,{
        ...data,FEATUREDIMAGE: file? file.$id : ""
      })
      if(dbPost){
        navigate(`/post/${dbPost.$id}`)
      }
    }
    else{
      let file = await file ? service.UploadFile() : ""
      if (file){

        let dbPost = await service.CreatePost(post.$id,{
          ...data ,
          USERID : userData.$id,
          FEATUREDIMAGE : file.$id
        })
        if(dbPost){
          navigate(`/post/${dbPost.$id}`)
        }

      }
      let slugTransform = useCallback((value)=>{
        if(value && typeof value == "string"){
          return value.trim()
          .toLowerCase()
          .replace(/[^a-zA-Z\d\s]/g,"-")
          .replace(/ [\s] /g , "-")
        }
      },[])

      useEffect(()=>{
        let subscription = watch ((value,{name})=>{
          if (name=="title"){
            setValue("slug",slugTransform(value.title),{shouldValidate:true})
          }
        })
        return ()=>{
          subscription.unsubscribe()
        }
      },[watch,slugTransform,setValue])
    }
  }
  return (
        <form onSubmit={handleSubmit(submit)}>
    <div>
        <Input
            label="Title :"
            placeholder="Title"
            {...register("title", { required: true })}
        />

        <Input
            label="Slug :"
            placeholder="Slug"
            {...register("slug", { required: true })} 
            onInput={(e) => {
                setValue(
                    "slug",
                    slugTransform(e.currentTarget.value),
                    { shouldValidate: true }
                );
            }}
        />

        <RTE
            label="Content :"
            name="content"
            control={control}
            defaultValue={getValues("content")}
        />
    </div>

    <div>
        <Input
            label="Featured Image :"
            type="file"
            accept="image/png, image/jpg, image/jpeg, image/gif"
            {...register("image", { required: !post })}
        />

        {post && (
            <div>
                <img
                    src={appwriteService.getFilePreview(post.featuredImage)}
                    alt={post.title}
                />
            </div>
        )}

        <Select
            options={["active", "inactive"]}
            label="Status"
            {...register("status", { required: true })}
        />

        <Button type="submit">
            {post ? "Update" : "Submit"}
        </Button>
    </div>
</form>
  )
}

export default Postform