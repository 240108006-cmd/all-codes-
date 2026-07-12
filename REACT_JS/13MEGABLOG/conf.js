let conf ={
    appwriteUrl : String(import.meta.VITE_APPWRITE_URL),
    appwriteBucketId : String(import.meta.VITE_APPWRITE_BUCKET_ID),
    appwriteCollectionId : String(import.meta.VITE_APPWRITE_COLLECTION_ID),
    appwriteDatabaseId : String(import.meta.VITE_APPWRITE_DATABASE_ID),
    appwriteProjectId : String(import.meta.VITE_APPWRITE_PROJECT_ID)
}
export default conf