const Task = require("../models/Task");

exports.createTask = async(req,res)=>{

    try{

        const task = new Task({
            user:req.user.id,
            ...req.body
        });

        await task.save();

        res.json(task);

    }catch(err){

        res.status(500).send("Server Error");

    }

};

exports.getTasks = async(req,res)=>{

    const {page=1,limit=10,search=""} = req.query;

    const tasks = await Task.find({
        user:req.user.id,
        title:{$regex:search,$options:"i"}
    })
    .skip((page-1)*limit)
    .limit(Number(limit))
    .sort({createdAt:-1});

    res.json(tasks);
};

exports.updateTask = async(req,res)=>{

    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(task);
};

exports.deleteTask = async(req,res)=>{

    await Task.findByIdAndDelete(req.params.id);

    res.json({msg:"Task deleted"});
};