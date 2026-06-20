// importting http in-build module in js
// const http = require('http');

// importing library express
const express = require("express");

const app = express();
// --------mongoose import ------
const mongoose = require('mongoose');

app.use(express.json());
// cors library
const cors=require('cors');
app.use(cors());


// creating  and connecting database DB
mongoose.connect('mongodb://localhost:27017/todoapp')
    .then(() => {
        console.log('Database created successfully..........')
    })
    .catch((err) => {
        console.log(err)
    })

// creating schema for collection
const todoschema = new mongoose.Schema({
    title: {
        required: true,
        type: String
    },
    discription: String
});
// creating collection for database
const todoModel = mongoose.model('todo', todoschema)


// ----------------------------create todo list ----------------------------

// midleware function
app.post("/todo", async (req, res) => {
    const { title, discription } = req.body;
    // error handling 
    try {
        const newtodo = new todoModel({ title, discription });
        await newtodo.save()                           // save the database
        res.json(newtodo)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
});
// --------------------Read todo list -----------------------
app.get('/todo', async (req, res) => {
    try {
        const todoList = await todoModel.find()
        res.json(todoList)
    }
    catch {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
})
// --------------------- Update todo list  -----------------------
app.put('/todo/:demo', async (req, res) => {
    const { title, discription } = req.body;
    try {
        const abc = req.params.demo;
        const updateTodo = await todoModel.findByIdAndUpdate(abc, { title, discription }, { new: true });

        // when id not found in DB, it will return null
        if (!updateTodo) {
            return res.status(404).json({ message: 'item is Not Found' })
        }
        res.json(updateTodo);
    } catch {
        console.log(error);
        res.status(500).json({ message: error.message })
    }

})
// -------------------- delete todo list-------------------------------
app.delete('/todo/:test',async (req,res)=>{
    try{
        const id=req.params.test;
        await todoModel.findByIdAndDelete(id)
        res.status(204).end();
    }catch{
        console.log(error);
        res.status(500).json({message:error.message})
    }
})

// port number for server
let portNo = 3030;

// creating server
app.listen(portNo, () => {
    console.log(`server is running ${portNo}.....`)
})
