// ดึง Element ต่างๆ มาจาก HTML
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// โหลดข้อมูลจาก LocalStorage เมื่อเปิดหน้าเว็บ
document.addEventListener('DOMContentLoaded', loadTasks);

// กดปุ่ม "เพิ่ม"
addBtn.addEventListener('click', addTask);

// กดปุ่ม "Enter" เพื่อเพิ่มงาน
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// ฟังก์ชันเพิ่มงาน
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('กรุณากรอกสิ่งที่ต้องทำด้วยครับ!');
        return;
    }

    createTaskElement(taskText, false);
    saveTasks();
    taskInput.value = ''; // เคลียร์ช่องพิมพ์
}

// ฟังก์ชันสร้างรายการ (HTML element)
function createTaskElement(text, isCompleted) {
    const li = document.createElement('li');
    if (isCompleted) {
        li.classList.add('completed');
    }

    // ส่วนข้อความและ Checkbox (จำลองด้วยการกดที่ข้อความ)
    const taskContent = document.createElement('div');
    taskContent.classList.add('task-content');
    
    const textSpan = document.createElement('span');
    textSpan.classList.add('task-text');
    textSpan.innerText = text;

    taskContent.appendChild(textSpan);

    // กดที่ตัวหนังสือเพื่อขีดฆ่า (ทำเสร็จแล้ว)
    taskContent.addEventListener('click', function() {
        li.classList.toggle('completed');
        saveTasks();
    });

    // ปุ่มลบ
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '&times;'; // สัญลักษณ์กากบาท
    deleteBtn.addEventListener('click', function() {
        li.remove();
        saveTasks();
    });

    // ประกอบร่างใส่ใน li
    li.appendChild(taskContent);
    li.appendChild(deleteBtn);

    // นำ li ไปใส่ใน ul
    taskList.appendChild(li);
}

// ฟังก์ชันบันทึกข้อมูลลง LocalStorage
function saveTasks() {
    const tasks = [];
    const items = taskList.querySelectorAll('li');
    items.forEach(item => {
        tasks.push({
            text: item.querySelector('.task-text').innerText,
            completed: item.classList.contains('completed')
        });
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

// ฟังก์ชันโหลดข้อมูลจาก LocalStorage
function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('myTasks'));
    if (savedTasks) {
        savedTasks.forEach(task => {
            createTaskElement(task.text, task.completed);
        });
    }
}
