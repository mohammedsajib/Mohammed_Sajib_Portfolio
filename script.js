const nav=document.getElementById("nav"), hamburger=document.getElementById("hamburger");
hamburger.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const sections=document.querySelectorAll("section[id]"), links=document.querySelectorAll("nav a");
window.addEventListener("scroll",()=>{let current="";sections.forEach(s=>{if(scrollY>=s.offsetTop-130)current=s.id});links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+current))});
document.getElementById("year").textContent=new Date().getFullYear();
function sendMail(e){e.preventDefault();const n=document.getElementById("name").value,em=document.getElementById("email").value,m=document.getElementById("message").value;window.location.href=`mailto:mdsajibmia1100@gmail.com?subject=Portfolio%20Message%20from%20${encodeURIComponent(n)}&body=${encodeURIComponent("From: "+em+"\n\n"+m)}`;}
