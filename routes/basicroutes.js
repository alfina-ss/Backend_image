const express=require('express')
const app=express()
const router=express.Router()
router.use(express.json())
let data=[{"id":1,"image":"parrot","image":"url","imagedetails":"bird"},
    {"id":2,"image":"lion","image":"url","imagedetails":"animal"},
    {"id":3,"image":"we are strangers","image":"url","imagedetails":"book"}
]
router.get("/",(req,res)=>{
    res.send(data)
})
router.post("/insert",(req,res)=>{
console.log(req.body)
data.push(req.body)
res.send(data)
})
router.put("/update",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=data.findIndex(item=>item.id==id)
    if(index!==-1){
data[index]=req.body
res.send(data)
    }
    else{
        res.send("data not found")
    }
})
router.put("/delete",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=data.findIndex(item=>item.id==id)
    if(index!==-1){

data.splice(index,1)
res.send(data)
    }
    else{
        res.send("data not found")
    }
})












module.exports=router