/**Create the taskManager.js Module: 
○ Define and export the following functions: 
1. addTask(tasks, task): Adds a new task to the task list. 
2. listTasks(tasks): Logs all tasks to the console. */

function addTask(tasks, task){
    tasks.push(task);
    return tasks;
}

function listTasks(tasks){
    for(let task of tasks){
        console.log(task);
    }
}
// console.log(addTask(["a","b","c"], "d"));
// listTasks(["a","b","c"]);
module.exports ={
    addTask : addTask,
    listTasks
}
