import express from "express";
const app = express();
const port = 3000;

app.get("/home",(req,res) =>{
  res.send(`welcome to the server port ${port}`);
})

app.listen(port ,() =>{
  console.log(`server running on the ${port}.`)
});
