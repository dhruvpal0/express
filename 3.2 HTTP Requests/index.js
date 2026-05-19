import express from "express";
const app = express();
const port = 3000;

app.get("/",(req,res)=>{
    res.send("hello,Baby!");  
});
app.get("/about",(req,res) =>{
    res.send("hello, you want to know about me....");
});

app.listen(port,()=>{
    console.log(`server running on port ${port}.`);
})
