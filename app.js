var parent = document.getElementById("parent")

function addNote(){
    var input = document.getElementById("input")
console.log(input.value)

if(input.value.length <= 5){
    alert("invalid value")
    return;
}


var card = document.createElement("div")
card.className ="card"

card.innerHTML = `
<h3>${input.value}</h3>
<button onclick="editNote(this)">Edit</button>
<button onclick="deleteNote(this)">Delete</button>
`

parent.appendChild(card)

input.value= ""

}



function deleteNote(btn){
    btn.parentNode.remove()
}


function editNote(btn){
    var text = btn.previousElementSibling.innerText
     var newText = prompt("Edit Your Note" , text)
     btn.previousElementSibling.innerText= newText
   
}

function deleteAll(){
    parent.innerHTML= ""
}
