import express from 'express'

const app = express()

app.use('/home',(req,res,next)=>{
    console.log(req.method)
    // res.end("Home Page")
    //res.send("HOME PAGE")
    res.status(200).json(["Alan","Athul"])
    //next()
})

app.use((req,res,next)=>{
    res.end("sample middleware")
})
app.listen(3000,()=>{
    console.log("Server started")
})