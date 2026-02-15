const multer=require("multer")
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"/imageUploads")
    },
    filename:(req,file,cb)=>{
      cb(null,`image-${Date.now()}-${file.originalname}`)
    }
});
const fileFilter=(req,file,cb)=>{
    if (file.mimetype=="image/jpg"||file.mimetype=="image/png"||file.mimetype=="jpeg") {
        cb(null,true)
    }else{
        cb(new Error("only accepts these files"))
    }
}
const multerConfig=({
    storage,
    fileFilter
})
module.exports=multerConfig