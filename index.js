const express=require('express');
const app=express();//server instance create hoga 

app.get('/',(req,res)=>{
    res.send('hello world')
});

app.get('/about',(req,res)=>{
    res.send('this is about page')
});

app.get('/home',(req,res)=>{
    res.send('hello how are you ');
})
app.listen(3000);//server ko start krna 


