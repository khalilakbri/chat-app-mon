const socket = io()

const chatForm = document.querySelector("#chatForm")
const chatBox = document.querySelector("#chatBox")
const chatList = document.querySelector("#chatList")

const username = prompt("Enter your name")
socket.emit("set username",username)

chatForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    const msg = chatBox.value
    socket.emit('chat message',msg)
    chatBox.value=""
})

socket.on("chat message",(data)=>{
    const li = document.createElement("li")
    li.textContent = `${data.username}: ${data.message}`
    chatList.appendChild(li)
})