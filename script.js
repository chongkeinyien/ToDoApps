let tasks = ""
function addTask(){
  const newTask = prompt("Add your task: ")
  alert(`${newTask} had been added!`)
  tasks+=`- ${newTask} \n`
  return newTask
}


function viewTask(){
  let taskList = "Your task list: \n"
  alert(`${taskList} ${tasks}`)
}