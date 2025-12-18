 const display = document.getElementById('display');

function appendValue(value) {
   display = display+value;
  //  display.value+=document.getElementById('append value')
  // display += app;
}

function clearDisplay() {
   display= '';
  // display = '';
}

function calculate() {
  try {
    display = eval(display.value);
  } catch {
    display = 'Error';
  }
}


// var display=document.getElementById("display");


// var buttons=document.getElementsByTagNameNS("buttons");

// function calculate(value){
//         if(value==="C"){
//           display.value="";
//         }else if(value==="="){
//           display.value=eval(display.value);
//         }else if(value==="+"){
//           display.value=display+(display.value);
//         }else if(value==="="){
//           display.value=eval(display.value);
//         } 
//         else{
//           display.value=display.value+value;
//         }
// }

// for (var i=0;i<buttons.clientHeight;i++){
//   buttons[i].addEventListener("click",
//   function( ){
//     calculate(this.innerText)
//   });
// }
















