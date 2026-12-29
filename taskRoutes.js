const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Task = require("../models/Task");
const cors = require("cors");

app.use(cors());
app.use(express.json());


// getting-started.js
main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

//all tasks
app.get("/tasks",async(req,res) => {
    let tasks = await Task.find();
    res.json(tasks);
})

app.get("/tasks/get",async(req,res) => {
    const {id} = req.query;
    let task = await Task.findById(id);
    res.json(task);
})



app.put("/tasks/update",async(req,res) => {
    const {id,title,description,priority} = req.body;
    console.log(title,description,priority);
    console.log(id);
    let task = await Task.findById(id);
    task.title = title;
    task.description = description;
    task.priority = priority;
    await task.save();
})


//creating new task
app.post("/tasks",async(req,res) => {
    try{
        let {title,description,priority} = req.body;
        let task = new Task();

        task.title = title;
        task.description = description;
        task.priority = priority;


        await task.save();
    }catch(err){
        console.log(err.message);
        res.status(500).json({message:err.message});
    }
})

app.get("/",(req,res) => {
    res.send("you are at the home route");
})



app.listen(8080,(req,res) => {
    console.log("app started listening");
})