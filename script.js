import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const ANNON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVlcHVxcWFpcHdsanBudG9qbHpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxMTMwOTcsImV4cCI6MjA4NTY4OTA5N30.DmJnBJ7pg-9beRuTYLqV3whmSSO60WbKpFIq07VKYNU";
const SUPABASE_URL = 'https://uepuqqaipwljpntojlzr.supabase.co';

const supabaseClient = createClient(SUPABASE_URL, ANNON_KEY);
const addBtn = document.getElementById('addBtn');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');
const taskMeta = document.querySelector('#taskMeta');
const progressBar = document.querySelector('#progressBar');

function updateHeaderStats(todoValues) {
  const total = todoValues.length;
  const completed = todoValues.filter((todo) => todo.iscompleted).length;
  const pending = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  taskMeta.textContent = `${total} task${total === 1 ? '' : 's'} | ${pending} pending`;
  progressBar.style.width = `${progress}%`;
}

async function addTask() {
  const todoText = taskInput.value.trim();
  if (!todoText) return alert('Please insert a task');

  const todoValue = { todo: todoText, iscompleted: false };
  const { error } = await supabaseClient.from('todos').insert(todoValue);
  taskInput.value = '';

  if (error) {
    alert('Error in adding todo: ' + error.message);
    return;
  }

  loadTodosFromSupabase();
}

function showUi(todoValues = []) {
  taskList.innerHTML = '';
  updateHeaderStats(todoValues);

  if (todoValues.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No tasks yet. Add one to start your day.';
    taskList.appendChild(li);
    return;
  }

  todoValues.forEach((singleTodo) => {
    const li = document.createElement('li');
    const leftDiv = document.createElement('div');
    leftDiv.className = 'task-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = singleTodo.iscompleted;

    const span = document.createElement('span');
    span.textContent = singleTodo.todo;
    if (singleTodo.iscompleted) span.classList.add('completed');

    checkbox.addEventListener('change', () => {
      const newValue = checkbox.checked;
      span.classList.toggle('completed', newValue);
      updateTask(newValue, singleTodo.id);
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'X';
    delBtn.className = 'delete-btn';
    delBtn.addEventListener('click', () => deleteTodo(singleTodo.id));

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);
    li.appendChild(leftDiv);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

async function loadTodosFromSupabase() {
  const { data, error } = await supabaseClient
    .from('todos')
    .select('*')
    .order('id', { ascending: false });

  if (error) {
    alert('Error fetching todos: ' + error.message);
    return;
  }

  showUi(data);
}

async function updateTask(newValue, id) {
  const { error } = await supabaseClient
    .from('todos')
    .update({ iscompleted: newValue })
    .eq('id', id);

  if (error) {
    alert('Error updating task: ' + error.message);
    loadTodosFromSupabase();
    return;
  }

  loadTodosFromSupabase();
}

async function deleteTodo(id) {
  const { error } = await supabaseClient
    .from('todos')
    .delete()
    .eq('id', id);

  if (error) {
    alert('Error deleting todo: ' + error.message);
    return;
  }

  loadTodosFromSupabase();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') addTask();
});

loadTodosFromSupabase();
