"use strict";
const menu=document.getElementById("mobile-menu");
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.open=false}));
document.addEventListener("click",e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu.open=false});
document.getElementById("lead-form").addEventListener("submit",e=>{e.preventDefault();const s=document.getElementById("form-status");s.hidden=false;s.textContent="Preview validation successful. Your details have not been sent. Lead delivery is not connected yet."});
