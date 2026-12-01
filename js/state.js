var cart=[],wish=[],slide=0,timer;
function by(id){return P.filter(function(p){return p[0]==id})[0]}
function loadState(){
try{
var sc=JSON.parse(localStorage.getItem("sn_cart")||"[]");
if(Array.isArray(sc))cart=sc.filter(function(c){return c&&by(c.id)&&c.q>0}).map(function(c){return {id:c.id,q:Math.floor(c.q),sz:c.sz||"M"}});
var sw=JSON.parse(localStorage.getItem("sn_wish")||"[]");
if(Array.isArray(sw))wish=sw.filter(function(id,i,a){return by(id)&&a.indexOf(id)==i});
}catch(e){}
}
function saveState(){
try{localStorage.setItem("sn_cart",JSON.stringify(cart));localStorage.setItem("sn_wish",JSON.stringify(wish))}catch(e){}
}
function syncWishButtons(id){
var on=wish.indexOf(id)>-1;
document.querySelectorAll('[data-wish-id="'+id+'"]').forEach(function(b){
if(b.classList.contains("wl")){
b.classList.toggle("on",on);
b.textContent=on?"♥":"♡";
b.setAttribute("aria-pressed",on?"true":"false");
}else{
b.textContent=on?"♥ Wishlisted":"♡ Wishlist";
b.setAttribute("aria-pressed",on?"true":"false");
}
});
}
function tw(id){
var i=wish.indexOf(id);
i>-1?wish.splice(i,1):wish.push(id);
saveState();cnt();
var v=decodeURIComponent(location.hash.slice(1)||"home").split("/")[0];
if(v=="wishlist")render();
else syncWishButtons(id);
}
function add(id,sz){
var f=cart.filter(function(c){return c.id==id&&c.sz==(sz||"M")})[0];
f?f.q++:cart.push({id:id,q:1,sz:sz||"M"});
saveState();cnt();toast("Added to cart");
}
function cnt(){
var w=$("#wc"),c=$("#cc");
if(w)w.textContent=wish.length;
if(c)c.textContent=cart.reduce(function(a,x){return a+x.q},0);
}
loadState();
