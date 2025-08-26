

// var y = ["reem","hoba","ali","loly","mazen"]; 

//   y.splice(2,2,"lara") 


// document.write(y); 
/*
var x=5;
function getData(){
 x=10;
console.log();
(x)
}
getData();

console.log(x); 
*/
/*var r=10;
document.write(Math.log(r +"<br"));

var x=document.links;
for (i=0; i<x.length ; i++){
    x[i].style.textDecoration="none";

    x[i].style.color="gray";
}
*/

function myWork(){
   var works = document.querySelector("#works").value;
   var result = document.querySelector("#result");
   if (works==""){
    alert("Enter Value")
    return false;
   }

  var myLi = document.createElement("li");
  myLi.className=" d-flex justify-content-between align-items-center"
  myLi.innerHTML = works;

  var delBtn = document.createElement('button')
  delBtn.className="btn btn-sm btn-danger mt-1";

  delBtn.innerHTML="x";

  delBtn.onclick=function(){
    result.removeChild(myLi);
  };
  myLi.appendChild(delBtn)
  result.appendChild(myLi);

  document.querySelector("#works").value="";
  return false;
}



