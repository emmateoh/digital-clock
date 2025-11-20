const hours = document.getElementById("hours");
const mins = document.getElementById("mins");
const secs = document.getElementById("secs");

setInterval (() => {
let cuurentTime = new Date();

hours.innerHTML = cuurentTime.getHours();
mins.innerHTML = cuurentTime.getMinutes();
secs.innerHTML = cuurentTime.getSeconds();
}, 1000);