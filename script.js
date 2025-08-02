let inpBox = document.getElementById("inp_content");
let btn= document.getElementById("btn");
let toDoCon = document.getElementById("task-list-con");
let inputList = document.getElementById("inp");
var events;

function addTodo(){
   let inpData = inputList.value;
   console.log(inpData);
   if(inpData.length <=0){
    alert('enter the task...!');
   }
   else{
    if(btn.innerHTML=="Edit"){
      events.target.previousElementSibling.innerHTML=inpData;
      inpBox.value="";
      btn.innerHTML="Add";
    }  else{

    
    console.log(inpData);
    let addList= document.createElement("li");
    let tasks= document.createElement("p");
    let editBtn = document.createElement("button");
    let  deleteBtn = document.createElement("button");

    tasks.innerHTML=inpData;

    editBtn.innerHTML="Edit"
    deleteBtn.innerHTML="delete"
    addList.appendChild(tasks);
    addList.appendChild(editBtn);
    addList.appendChild(deleteBtn);
    toDoCon.appendChild(addList)

    inputList.value="";
    editBtn.id="edit";
    deleteBtn.id="delete";
    toDoCon.addEventListener("click",todoupdate);
    editBtn.addEventListener("click",to)
    }
    
   }
   
}

function todoupdate(e){
      if (e.target.innerHTML==='delete'){
         e.target.parentElement.remove(); 
      }
   }

   function to (s){
      
         // inpBox.value=s.target.previousElementSibling.innerHTML
         inpBox.value=s.target.parentElement.innerHTML
         console.log(s.target.parentElement);
         

         btn.innerHTML=="Edit" 
      
      }

   



btn.addEventListener("click",addTodo);
