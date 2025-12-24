import express from 'express'
import mongoose from 'mongoose'
const app=express();
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/Shop')
.then(()=>console.log('Mongodb Connected'))
.catch(()=>console.log('Error'))

const ProductSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:Number,
    category:String,
    available:{
        type:Boolean,
        default:true
    },
});
const ProductModel= mongoose.model('Products', productSchema)

app.post('/product',async(req,res)=>{
    if(!req.body){
        res.status(400).send("Give the proper details");
    }

    const pro=new ProductModel(req.body)
    await pro.save();
    res.send("Data added");

});

app.get('/product',async(req,res)=>{
    let data=await ProductModel.find();
    res.json(data)

})




app.listen(3002,()=>{
    console.log('server started at port 3002');
});
