"use strict";

/*
   New Perspectives on HTML5 and CSS3, 7th Edition
   Tutorial 9
   Review Assignment

   Event Timer
   Author: 
   Date:   

*/

showClock();
setInterval(showClock, 1000);

function showClock() {
   var thisDay = new Date(); 
   var localDate = thisDay.toLocaleDateString();
   var localTime = thisDay.toLocaleTimeString();

   document.getElementById("currentTime").innerHTML = "<span>" + localDate + "</span><span>" + localTime + "</span>";

   var j4Date = nextJuly4(thisDay);
   j4Date.setHours(21);

   var dLeft = (j4Date - thisDay) / (1000 * 60 * 60 * 24);
   var hLeft = (dLeft - Math.floor(dLeft)) * 24;
   var mLeft = (hLeft - Math.floor(hLeft)) * 60;
   var sLeft = (mLeft - Math.floor(mLeft)) * 60;

   document.getElementById("dLeft").textContent = Math.floor(dLeft);
   document.getElementById("hLeft").textContent = Math.floor(hLeft);
   document.getElementById("mLeft").textContent = Math.floor(mLeft);
   document.getElementById("sLeft").textContent = Math.floor(sLeft);
}

function nextJuly4(currentDate) {
   var cYear = currentDate.getFullYear();
   var jDate = new Date("July 4, 2018");
   jDate.setFullYear(cYear);
   if ((jDate - currentDate) < 0) jDate.setFullYear(cYear + 1);
   return jDate;
}