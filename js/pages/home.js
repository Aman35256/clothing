function home(){
var a=P.filter(function(p){return p[5]=="New"}),h=P.filter(function(p){return p[5]=="Hot"});
return '<h1 class="visually-hidden">Shanz &amp; Nikz — Ethnic and Fusion Wear Store</h1><div class="hero" role="region" aria-label="Featured collections">'+SL.map(function(s,i){return '<div class="slide" style="'+g(i*2+1)+'"><div><small>'+s[0]+'</small><h2>'+s[1]+'</h2><p>'+s[2]+'</p><a class="btn" href="#cat/'+s[3]+'/">Shop Now</a></div></div>'}).join("")+'<div class="dots">'+SL.map(function(_,i){return '<button type="button" onclick="show('+i+')" aria-label="Go to slide '+(i+1)+'"></button>'}).join("")+'</div></div>'
+'<h2 class="sec">Popular Categories</h2><div class="cats">'+CATS.map(function(c,i){return '<a class="cat" href="#cat/'+c[1]+'/'+(c[2]||"")+'"><div class="im" style="'+g(i*3)+'">'+c[0][0]+'</div>'+c[0]+'</a>'}).join("")+'</div>'
+'<h2 class="sec">New Arrivals<a href="#cat/New/">View More</a></h2>'+grid(a.slice(0,4))
+'<h2 class="sec">Monthly Best Sell<a href="#cat/Hot/">View More</a></h2>'+grid(h.slice(0,8))
+'<h2 class="sec">Men’s Collection<a href="#cat/All/M">View More</a></h2>'+grid(P.filter(function(p){return p[3]=="M"}).slice(0,8))
+'<h2 class="sec">Women’s Collection<a href="#cat/All/W">View More</a></h2>'+grid(P.filter(function(p){return p[3]=="W"}).slice(0,8))
+'<div class="feat">'+[["💳","Secured Payments"],["🚚","Free Shipping*"],["✨","Premium Quality"],["🌍","Worldwide Delivery*"],["🔁","7 Days Exchange"],["🎧","Easy Customer Support"]].map(function(f){return '<div><span>'+f[0]+'</span>'+f[1]+'</div>'}).join("")+'</div>'}
function show(i){slide=i;var s=document.querySelectorAll(".slide"),d=document.querySelectorAll(".dots button");s.forEach(function(e,j){e.classList.toggle("on",j==i)});d.forEach(function(e,j){e.classList.toggle("on",j==i);e.setAttribute("aria-current",j==i?"true":"false")})}
