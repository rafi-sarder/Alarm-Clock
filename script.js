const clock = document.getElementById("clock")
const dateInput = document.getElementById("alarmDate")
const timeInput = document.getElementById("alarmTime")
const addAlarmBtn = document.getElementById("addAlarm")
const alarmList = document.getElementById("alarmList")
const alarmSound = document.getElementById("alarmSound")

let alarms = []

alarmSound.loop = true

function updateClock(){

let now = new Date()

let h = String(now.getHours()).padStart(2,'0')
let m = String(now.getMinutes()).padStart(2,'0')
let s = String(now.getSeconds()).padStart(2,'0')

clock.textContent = `${h}:${m}:${s}`

checkAlarms(now)

}

setInterval(updateClock,1000)

function addAlarm(){

let date = dateInput.value
let time = timeInput.value

if(!date || !time){
alert("Select date and time")
return
}

let alarmTime = `${date}T${time}`

alarms.push(alarmTime)

let li = document.createElement("li")
li.textContent = `${date} ${time}`

alarmList.appendChild(li)

}

addAlarmBtn.addEventListener("click",addAlarm)

function checkAlarms(now){

alarms.forEach((alarm,index) => {

let alarmDate = new Date(alarm)

if(
now.getFullYear() === alarmDate.getFullYear() &&
now.getMonth() === alarmDate.getMonth() &&
now.getDate() === alarmDate.getDate() &&
now.getHours() === alarmDate.getHours() &&
now.getMinutes() === alarmDate.getMinutes() &&
now.getSeconds() === alarmDate.getSeconds()
){

alarmSound.play()

setTimeout(()=>{
alert("⏰ Alarm Time!")

alarmSound.pause()
alarmSound.currentTime = 0

alarms.splice(index,1)

},100)

}

})

}