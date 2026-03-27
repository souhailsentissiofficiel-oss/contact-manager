let contacts = []

const list = document.getElementById("contactList")
const search = document.getElementById("search")

// load contacts from json
async function loadContacts(){

let response = await fetch("contacts.json")

let data = await response.json()

contacts = data.contacts

saveLocal()

displayContacts()

}

// save to localStorage
function saveLocal(){

localStorage.setItem("contacts",JSON.stringify(contacts))

}

// load from localStorage
function loadLocal(){

let data = localStorage.getItem("contacts")

if(data){

contacts = JSON.parse(data)

displayContacts()

}

}

// display contacts
function displayContacts(){

list.innerHTML=""

contacts.forEach((c,index)=>{

let li = document.createElement("li")

li.innerHTML = `
${c.name} | ${c.phone}
<button class="delete" onclick="deleteContact(${index})">X</button>
`

list.appendChild(li)

})

}

// add contact
function addContact(){

let name = document.getElementById("name").value
let phone = document.getElementById("phone").value
let email = document.getElementById("email").value

if(name=="" || phone==""){

alert("Please fill all fields")

return

}

let contact = {

name:name,
phone:phone,
email:email

}

contacts.push(contact)

saveLocal()

displayContacts()

}

// delete contact
function deleteContact(index){

contacts.splice(index,1)

saveLocal()

displayContacts()

}

// search contact
search.addEventListener("input",()=>{

let value = search.value.toLowerCase()

let filtered = contacts.filter(c =>
c.name.toLowerCase().includes(value)
)

list.innerHTML=""

filtered.forEach((c,index)=>{

let li = document.createElement("li")

li.innerHTML = `
${c.name} | ${c.phone}
<button class="delete" onclick="deleteContact(${index})">X</button>
`

list.appendChild(li)

})

})

// start
loadLocal()

if(contacts.length===0){

loadContacts()

}