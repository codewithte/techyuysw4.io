// function addSubject(){
//     var subject = document.getElementById("subject").value;
//     if(subject == ""){
//         alert("Please input your subject!");
//         return;
//     } else{
//         var li = document.createElement("li");
//         // li.textContent=subject;
//         li.className = "list-item";
//         var span = document.createElement("span");
//         span.textContent = subject;
//         var editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         editBtn.className = "btn-grad"
//         editBtn.onclick = function(){
//             var newSubject = prompt("Edit Subject", span.textContent);
//             if(newSubject !=null && newSubject !=""){
//                 span.textContent = newSubject;
//             }
            
//         }
//         //create element button
//         var deleteBtn = document.createElement("button");
//         deleteBtn.className = "btn1-grad";
//         deleteBtn.textContent = "Delete";
//         deleteBtn.onclick = function(){
//             if(confirm("Are you sure that you want to delete this subject")){
//                 li.remove();
//             }
//         };
        
//         li.appendChild(span);
//         li.appendChild(editBtn);
//         li.appendChild(deleteBtn);

        

//         document.getElementById("listSubject").appendChild(li);
//         document.getElementById("subject").value = "";
//     }

// }



// function addSubject(){
//     var subject = document.getElementById("subject").value.trim();
//     var listsubject = document.getElementById("subject");   
//     if(subject == ""){
//         alert("Please input your subject!");
//         return;
//     } else{
//         if(isDuplicate(subject)){
//             alert("The subject has already exist");
//             listsubject.focus();
//             listsubject.value="";
//             return;
//         }
//         var li = document.createElement("li");
//         var span = document.createElement("span");
//         span.textContent = subject;
//         span.className = "subject-text";
//         var btnContainer = document.createElement("div");
//         btnContainer.className = "btnContainer";
//         var editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         editBtn.className = "btn1-grad"
//         var deleteBtn =document.createElement("button");
//         deleteBtn.textContent = "Delete";
//         deleteBtn.className = "btn1-grad";
//         editBtn.onclick = function(){
//             var newSubject = prompt("Edit Subject", span.textContent);
//             if(newSubject !== null && newSubject !==""){
//                 span.textContent = newSubject;
//             }
//         }
//         deleteBtn.onclick = function(){
//             if(confirm("Are you sure that you want to delete this subject?")){
//             li.remove();
//             }
//         }
//         li.appendChild(span);
//         li.appendChild(btnContainer);
//         li.appendChild(editBtn);
//         li.appendChild(deleteBtn);
//         btnContainer.appendChild(editBtn);
//         btnContainer.appendChild(deleteBtn);
//         document.getElementById("listSubject").appendChild(li);
//         document.getElementById("subject").value = "";
        
//     }

// }
// function isDuplicate(subject){
//     var list = document.getElementById("listsubject");
//     var items = list.getElementById.className = "subject-text";
//     subject = subject.toLowerCase().trim();
//     for(var i=0; i<items.length;i++){
//         if(items[i].textContent.toLowerCase().trim() === subject){
//             return true;
//         }
//         return false;
//     }
// }


function addSubject(){
    var subject = document.getElementById("subject").value.trim();
        var listsubject = document.getElementById("subject");
        if(subject==""){
        alert("Please input your subject!");
        return;

   }else{
      // validation duplicate value
        if(isDuplicate(subject)){
         alert("The subject has already exist!");
          listsubject.focus();
          listsubject.value="";
         return;
      }
        var li= document.createElement("li");
        // li.textContent = subject;
        li.className = "listItem";
        var span= document.createElement("span");
        span.textContent =subject;
        span.className="subject-text";

        var btncontainer = document.createElement("div");
        btncontainer.className="btnContainer";

        var editBtn = document.createElement("button");
        editBtn.textContent= "Edit";
        editBtn.className = "btn1-grad";

        editBtn.onclick=function(){
            var newSubject=prompt("Edit Subject :" , span.textContent);
            // if(newSubject!=null && newSubject!=""){

            //     span.textContent = newSubject;
            if (newSubject === null) return;

                newSubject = newSubject.trim();

            if (newSubject == "") {
                alert("Subject cannot be empty!");
                return;
            }
            if (isDuplicate(newSubject, span)) {
                alert(" Please enter a new value to edit!");
                return;
            }
            span.textContent = newSubject;
        };
        // create element button delete
        var deletebtn=document.createElement("button");
        deletebtn.textContent="Delete";
        deletebtn.className = "btn1-grad";


        deletebtn.onclick= function(){
            if(confirm("Are you sure to delete this subject?")){
                li.remove();
                } 
            }

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deletebtn);
        li.appendChild(btncontainer);
        btncontainer.appendChild(editBtn);
        btncontainer.appendChild(deletebtn);
        document.getElementById("listsubject").appendChild(li);
        document.getElementById("subject").value="";

        // var editBtn = document.createElement("button");
        // editBtn.textContent = "Edit";

        // var deleteBtn = document.createElement("button");
        // deleteBtn.textContent = "Delete";
        // deleteBtn.className = "btn1-grad";
    }
}
// create function for duplicated values 
    function isDuplicate(subject) {
    var list = document.getElementById("listsubject");
    var items = list.getElementsByClassName("subject-text");

    subject = subject.toLowerCase().trim();

   for (var i = 0; i < items.length; i++) {
      if (items[i].textContent.toLowerCase().trim() == subject) {
        return true; // duplicate found
      }
   }
   return false; // no duplicate
}