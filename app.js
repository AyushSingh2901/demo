const express = require('express');

const app = express();

app.get('/',(req,res)=>{
    res.send("hi my name is chaman chaurasiya");
})
app.get('/dpk',(req,res)=>{
    res.send("mera lund bhut kala aur bada hai.");
})
app.get('/manglam',(req,res)=>{
    res.send("papa kab jammen mere naam karege aur didi ko kuch nhi milega !");
})

app.listen(6969,()=>{
    console.log("lauree bhag pada 6969 port pr");
})