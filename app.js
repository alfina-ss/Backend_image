const express=require('express')
const app=express()
const port=8000
const basicroutes=require('./routes/basicroutes')
app.use('/api',basicroutes)




app.listen(port,()=>{
    console.log(`app is listening at ${port}`);
    
})