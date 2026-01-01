let mediaRecorder;
let audioChunks = [];


const recordBtn = document.getElementById('recordBtn');
const audioPlayer = document.getElementById('audioPlayer');


recordBtn.addEventListener('mousedown', async () => {
const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
mediaRecorder = new MediaRecorder(stream);


mediaRecorder.start();
audioChunks = [];


mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
});


recordBtn.addEventListener('mouseup', () => {
mediaRecorder.stop();


mediaRecorder.onstop = async () => {
const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
const formData = new FormData();
formData.append('audio', audioBlob);


const res = await fetch('http://localhost:5000/api/audio/upload', {
method: 'POST',
body: formData
});


const data = await res.json();
audioPlayer.src = data.fileUrl;
};
});