function check(){
  let num1=parseInt(document.getElementById("num1").value);
  let message="";
  if(num1%2==0){
  message="This is the even number";
  }
  else{
    message="This is the odd number";
  }
  document.getElementById("result").innerText="result: "+message;
}
function checkLeapYear(){
  let num2=parseInt(document.getElementById("num2").value);
  let message="";
  if(num2%4==0){
  message="This is the leap year";
  }
  else{
    message="This is not the leap year";
  }
  document.getElementById("result2").innerText="result: "+message;
}



function checkEligibility(){
  let num3=parseInt(document.getElementById("num3").value);
  let message="";
  if(num3>=18){
  message="This is eligible";
  }
  else{
    message="This is not eligible";
  }
  document.getElementById("result3").innerText="result: "+message;
}
function checklarge(){
  let num4=parseInt(document.getElementById("num4").value);
  let num5=parseInt(document.getElementById("num5").value);
  let message="";
  if( num4>num5){
  message= num4 + " is larger";
  }
  else{
    message= num5 + " is larger";
  }
  document.getElementById("result4").innerText="result: "+message;
}
function checkvowels(){
  let num6=String(document.getElementById("num6").value);
  let message="";
  if(num6=='a'||num6=='e'||num6=='i'||num6=='o'||num6=='u'){
  message="This is the vowel";
  }
  else{
    message="This is not the vowel";
  }
  document.getElementById("result5").innerText="result: "+message;
}
    


function checknumber(){
  let num7=parseInt(document.getElementById("num7").value);
  let message="";
  if(num7<0){
  message="This is the negative number";
  }
  else if(num7>0){
    message="This is  the positive number";
  }
  else{
    message="This is zero";
  }
  document.getElementById("result6").innerText="result: "+message;
}
  


function checkage(){
  let num8=parseInt(document.getElementById("num8").value);
  let message="";
  if(num8>=65){
  message="This is the senior citizen";
  }
  else{
    message="This is not the senior citizen";
  }
  document.getElementById("result7").innerText="result: "+message;
}


function checkgrade(){
  let num9=parseInt(document.getElementById("num9").value);
  let message="";
  if(num9<100 && num9>=90){
  message="This is the grade A";
  }
  else if(num9<90 && num9>=80){
    message="This is the grade B";
  }
  else if(num9<80 && num9>=70){
    message="This is the grade C";
  }
  else if(num9<70 && num9>=60){
    message="This is the grade D";
  }
  else{
    message="This is the grade F";
  }
  document.getElementById("result8").innerText="result: "+message;
} 


function checknumber1(){
  let num10=parseInt(document.getElementById("num10").value);
  let message="";
  if(num10%5==0 && num10%7==0){
  message="This is the divisible of 5 and 7";
  }
  else{
    message="This is not the divisible of 5 and 7";
  }
  document.getElementById("result9").innerText="result: "+message;
}  


function checknumber2(){
  let num11=String(document.getElementById("num11").value);
  let message="";
  if(num11==""){

  message="This is the empty";
  }
  
  else{
    message="This is not the empty";
  }
  document.getElementById("result10").innerText="result: "+message;
}


function printnumbers(){
 let message="";
 for(let i=1;i<=10;i++){
  message+=i+" ";
 }
 document.getElementById("result11").innerText="result: "+message;
}
function sum(){
 let sum=0;
 for(let i=1;i<=50;i++){
  sum+=i;
 }
 document.getElementById("result12").innerText="result: "+sum;
 }
 function table(){
  let a=7;
  let message="";
  for(let i=1;i<=10;i++){
    message+=a+ " x " +i+" = "+(a*i)+"\n";
  }
document.getElementById("result13").innerText="result:\n "+message;
}
function even(){
  let message="";
  let i=2;
  while(i<=20){
    message+=i+" ";
    i+=2;
  }
  document.getElementById("result14").innerText="result: "+message;
}
function factorial(){

let fact=1;
let num13=parseInt(document.getElementById("num13").value);
for(let i=num13;i>=1;i--){
  fact*=i;
}
document.getElementById("result15").innerText="result: "+fact;}

function divisible(){
  let num7=3;
  let message="";
  for(let i=1;i<=100;i++){
    if(i%num7==0)
    message+=i+" ";
   
  }
  document.getElementById("result16").innerText="result: "+message;
}
function reverse(){
let b=123;
let message=0;
   while(b!=0){
  message=message*10+b%10;
  b=Math.floor(b/10);
}
document.getElementById("result17").innerText="result: "+message;} 