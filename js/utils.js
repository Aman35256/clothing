var $=function(s){return document.querySelector(s)};
var inr=function(n){return "₹ "+n.toLocaleString("en-IN")};
function esc(s){return String(s).replace(/[&<>"']/g,function(ch){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]})}
function g(id,i){return "background:linear-gradient(135deg,hsl("+HUES[(id+(i||0))%8]+",55%,55%),hsl("+HUES[(id+3+(i||0))%8]+",60%,38%))"}
function toast(m){var t=$("#toast");if(!t)return;t.textContent=m;t.style.display="block";clearTimeout(t._h);t._h=setTimeout(function(){t.style.display="none"},2200)}
function go(h){location.hash=h}
