function toggleNav(force){
var n=$("#nav"),b=$("#burger");
if(!n)return;
var on=typeof force==="boolean"?force:!n.classList.contains("on");
n.classList.toggle("on",on);
if(b)b.setAttribute("aria-expanded",on?"true":"false");
}
function toggleChat(force){
var w=$("#wb"),b=$("#wbtn");
if(!w)return;
var on=typeof force==="boolean"?force:!w.classList.contains("on");
w.classList.toggle("on",on);
if(b)b.setAttribute("aria-expanded",on?"true":"false");
}
function tab(n){
var t1=$("#t1"),t2=$("#t2"),nw=$("#nm-wrap"),nm=$("#nm"),pw=$("#auth-pass"),mt=$("#mt"),mb=$("#mbtn");
t1.className=n==1?"on":"";t2.className=n==2?"on":"";
t1.setAttribute("aria-selected",n==1?"true":"false");
t2.setAttribute("aria-selected",n==2?"true":"false");
nw.style.display=n==2?"block":"none";
nm.required=n==2;
pw.autocomplete=n==2?"new-password":"current-password";
mt.textContent=n==1?"Welcome back":"Create your account";
mb.textContent=n==1?"Log In":"Sign Up";
}
function openAuth(){
toggleNav(false);
var f=$("#auth-form"),d=$("#md");
if(f)f.reset();
tab(1);
if(d&&!d.open)d.showModal();
var em=$("#auth-email");if(em)em.focus();
}
function closeAuth(){
var d=$("#md");
if(d&&d.open)d.close();
}
function submitAuth(e){
e.preventDefault();
toast("Demo only: authentication is not connected");
e.target.reset();
closeAuth();
}
if(!("closedBy" in HTMLDialogElement.prototype)){
var d=$("#md");
if(d){
var outside=function(e){var r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
var pressedOut=false;
d.addEventListener("pointerdown",function(e){pressedOut=outside(e)});
d.addEventListener("pointerup",function(e){if(pressedOut&&outside(e))closeAuth()});
}
}
document.addEventListener("keydown",function(e){if(e.key==="Escape")toggleChat(false)});
