/** Use the Modules in app.js: 
○ Import the custom modules (taskManager.js and fileHandler.js) 
and the path built-in module. 
○ Implement the following functionality: 
1. Load existing tasks from a file named tasks.json. 
2. Add new tasks to the list. 
3. List all tasks. 
4. Save the updated task list back to the file 
Requirements 
● Use require to import all modules. 
● Test the program by adding, listing, and saving tasks.*/
const taskManager = require('./taskManager');
const fileHandler = require('./fileHandler');
const path = require('path');

let tasks = [{taskOne : "Clean the bathroom"}, {taskTwo : "Clean the Kitchen"}, {taskThree : "Clean the bathroom"}];
let taskFile = path.join(__dirname, "tasks.json");
console.log(taskFile);

fileHandler.saveTasks(taskFile, tasks);

//1. Load existing tasks from a file named tasks.json.
fileHandler.loadTasks(taskFile);

// 2. Add new tasks to the list. 
taskManager.addTask(tasks, {taskFour : "Clean the bathroom again!"});

//3. List all tasks.
taskManager.listTasks(tasks);

//4. Save the updated task list back to the file 
fileHandler.saveTasks(taskFile, tasks);

