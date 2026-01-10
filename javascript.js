const taskList = [];
const listElement = document.getElementById('taskList');
const statusText = document.getElementById('status');

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.lang = 'hi-IN';

recognition.onresult = (event) => {
  const transcript =
    event.results[event.results.length - 1][0].transcript.toLowerCase();

  statusText.innerText = `Heard: "${transcript}"`;

  if (transcript.startsWith('naya task')) {
    const taskText = transcript.replace('naya task', '').trim();
    if (taskText) addTask(taskText);
  }
};

recognition.onend = () => {
  recognition.start();
};

function addTask(task) {
  taskList.push({ text: task, done: false });
  renderTask();
}

function renderTask() {
  listElement.innerHTML = '';
  taskList.forEach((task, idx) => {
    const li = document.createElement('li');
    li.innerText = `${idx + 1}. ${task.text}`;
    listElement.appendChild(li);
  });
}

function startVoice() {
  statusText.innerText = 'Listening...';
  recognition.start();
}

document.getElementById('startBtn').addEventListener('click', startVoice);
