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
document.addEventListener("keydown",function(e){if(e.key==="Escape")toggleChat(false)});
function nav(){$("#nav").innerHTML='<div><a href="#home">Home</a></div><div><a href="#about">About</a></div>'+MENU.map(function(m){var root=m[0][0]=="W"?"Womens":"Mens";return '<div><a href="#cat/'+root+'/">'+m[0]+' ▾</a><div class="dd">'+m[1].map(function(s){return '<h6>'+s[0]+'</h6>'+s[1].map(function(c){return '<a href="#cat/'+c+'/'+(m[0][0]=="W"?"W":"M")+'">'+c+'</a>'}).join("")}).join("")+'</div></div>'}).join("")+'<div><a href="#contact">Contact</a></div>'}
function card(p){var on=wish.indexOf(p[0])>-1;return '<div class="card"><span class="tag">'+p[5]+'</span><button type="button" class="wl'+(on?' on':'')+'" data-wish-id="'+p[0]+'" onclick="tw('+p[0]+')" aria-label="Wishlist '+esc(p[1])+'" aria-pressed="'+(on?'true':'false')+'">'+(on?'♥':'♡')+'</button><a href="#p/'+p[0]+'"><div class="im" style="'+g(p[0])+'">'+p[1][0]+'</div></a><div class="bd"><small>'+p[2]+'</small><h4><a href="#p/'+p[0]+'">'+p[1]+'</a></h4><div class="pr">'+inr(p[4])+'<button type="button" class="btn" style="padding:6px 12px;font-size:13px" onclick="add('+p[0]+')">Add</button></div></div></div>'}
function grid(a){return '<div class="grid">'+a.map(card).join("")+'</div>'}
