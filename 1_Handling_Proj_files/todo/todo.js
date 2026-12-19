const fs = require('fs')
const filePath = "./task.json";

const loadTask = () =>{
    try {
        const dataBuffer = fs.readFileSync(filePath)
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
    } catch (error) {
        return []
    }
}

const saveTask = (task) =>{
    const dataJSON = JSON.stringify(task)
    fs.writeFileSync(filePath, dataJSON)
}

const addTask = (task) =>{
    const tasks = loadTask()
    tasks.push({task})
    saveTask(tasks)
    console.log(`Task added : ${task}`);
}
const command = process.argv[2]
const args = process.argv[3]



if(command === 'add'){
    addTask(args)
}else if (command === 'list'){
    listTask()
}else if (command === 'remove'){
    removeTask(parseInt(args))
}else{
    console.log('Command not found');
}
