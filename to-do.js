document.addEventListener('DOMContentLoaded', () => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (storedTasks) {
         storedTasks.forEach(task => tasks.push(task));
         updateTaskList();
         updateStatus();
    }
});
let tasks = [];
const savetasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
const addtask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if(text){
        const exist = tasks.some(task => 
            task.text.toLowerCase()===text.toLowerCase()
        );
        if(exist){
          alert("This tasks already exists!");
          taskInput.value="";
          return
        }
        tasks.push({text: text, completed: false});
        taskInput.value = "";
        updateTaskList();
        updateStatus();
        savetasks();
    }
    // console.log(task);

}
const toggletaskcompleted = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTaskList();
    updateStatus();
    savetasks();
    // console.log({tasks});
}

const deletetask = (index) => {
    tasks.splice(index, 1);
    updateTaskList();
    updateStatus();
    savetasks();
}
const edittask = (index) => {
    const taskInput = document.getElementById('taskInput');
    taskInput.value = tasks[index].text;
    tasks.splice(index, 1);
    updateTaskList();
    updateStatus();
    savetasks();
}    

const updateStatus = () => {
    const completedTasks = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;
    const progress =(completedTasks / totalTasks) * 100;
    const progressBar = document.getElementById('progress');
    progressBar.style.width = `${progress}%`;
    document.getElementById('numbers').innerText= `${completedTasks} / ${totalTasks}`;

    if(tasks.length > 0 && completedTasks === totalTasks){
        blaskConfetti();
}
}
const updateTaskList = () => {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = "";

    tasks.forEach((task,index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <div class="taskitem ">
             <div class="task ${task.completed ? 'completed' : ''}">
             <input type="checkbox" class="checkbox"  ${task.completed ? 'checked' : ''}>
             <p>${task.text}</p>
            </div>
            <div class="icons">
                <img src = "./images/edit.png" alt="edit" class="edit" onclick="edittask(${index})">
                <img src = "./images/delete.png" alt="delete" class="delete" onclick="deletetask(${index})">
            </div>
            </div>
        `;
        listItem.addEventListener('change', () => toggletaskcompleted(index));
        taskList.appendChild(listItem);
    });
}
document.getElementById('newtask').addEventListener('click', function(e){
    e.preventDefault();
    addtask();
    updateStatus();
})

const blaskConfetti = () => {
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
};
