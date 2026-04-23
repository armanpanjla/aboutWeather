import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
const Port = 5000;

app.get('/' ,(req,res)=>{
    res.send('server is active');
});

app.listen(Port,()=>{
    console.log(`server is running in : http://localhost:${Port}/`)
});


