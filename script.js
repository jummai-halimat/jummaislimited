var WA="2349137108149",EMAIL="hassanjummai2018@gmail.com";
function wa(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
document.getElementById("waBtn").href=wa("Hello, I would like to make an enquiry.");
document.getElementById("receiptBtn").href=wa("Hello, I have made a payment. My name: ");
document.getElementById("mailBtn").href="mailto:"+EMAIL;
function hook(id,fn){document.getElementById(id).addEventListener("submit",function(e){e.preventDefault();var d=new FormData(e.target),o={};d.forEach(function(v,k){o[k]=v});window.open(wa(fn(o)),"_blank")})}
hook("regForm",function(o){return "Student registration\nName: "+o.name+"\nPhone: "+o.phone+"\nEmail: "+(o.email||"-")+"\nCourse: "+o.course+"\nClass: "+o.mode});
hook("orderForm",function(o){return "New order\nName: "+o.name+"\nService: "+o.service+"\nDelivery: "+o.delivery+"\nDetails: "+o.details});
(function(){
var nav=document.getElementById("siteNav"),btn=document.getElementById("menuBtn"),scrim=document.getElementById("navScrim"),mq=window.matchMedia("(max-width:767px),(max-width:1366px) and (hover:none) and (pointer:coarse)");
function setOpen(open){nav.classList.toggle("open",open);scrim.classList.toggle("open",open);document.body.classList.toggle("nav-open",open);btn.setAttribute("aria-expanded",open);btn.setAttribute("aria-label",open?"Close menu":"Open menu");if(open){nav.querySelector("a").focus()}}
btn.addEventListener("click",function(){setOpen(!nav.classList.contains("open"))});
document.getElementById("menuClose").addEventListener("click",function(){setOpen(false);btn.focus()});
scrim.addEventListener("click",function(){setOpen(false)});
nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setOpen(false)})});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){setOpen(false);btn.focus()}});
mq.addEventListener("change",function(e){if(!e.matches)setOpen(false)});
})();
