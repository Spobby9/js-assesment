//Write a program that extracts the current hour and prints whether it’s AM or PM.


let today = new Date();

let hourNow = today.getHours();



if(hourNow==12){console.log(`Current Hour is 12 PM`)}
else if(hourNow>12){console.log(`Current hour is ${hourNow-12} PM`)}
else {console.log(`current hour is ${hourNow} AM`)}