const  express=require("express")
const router=express.Router()

//testing path
router.post("/test",(req,res)=>{
    res.status(200).json("working")
})

module.exports=router