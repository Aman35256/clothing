function pageTitle(v,h){
if(v=="cat")return catLabel(h[1]||"All",h[2])+" | Shanz & Nikz";
if(v=="p"){var p=by(+h[1]);return (p?p[1]:"Product Not Found")+" | Shanz & Nikz"}
if(v=="cart")return "Your Cart | Shanz & Nikz";
if(v=="wishlist")return "Wishlist | Shanz & Nikz";
if(v=="about")return "About Us | Shanz & Nikz";
if(v=="contact")return "Contact Us | Shanz & Nikz";
return "Shanz & Nikz | India’s #1 Clothing Brand";
}
function render(){
var h=decodeURIComponent(location.hash.slice(1)||"home").split("/"),v=h[0],a=$("#app");
clearInterval(timer);
a.innerHTML=v=="cat"?catPage(h[1]||"All",h[2],h[3]):v=="p"?prod(+h[1]):v=="cart"?cartPage():v=="wishlist"?wishPage():v=="about"?about():v=="contact"?contact():home();
document.title=pageTitle(v,h);
if(v=="home"||!v||!["cat","p","cart","wishlist","about","contact"].includes(v)){show(slide%SL.length);timer=setInterval(function(){show((slide+1)%SL.length)},4500)}
toggleNav(false);
}
window.addEventListener("hashchange",function(){render();window.scrollTo(0,0)});
nav();cnt();render();
