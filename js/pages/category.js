var catRoute={c:"All",sex:""};
function catLabel(c,sex){
if(c=="New")return "New Arrivals";
if(c=="Hot")return "Monthly Best Sell";
if(c=="Mens"||(c=="All"&&sex=="M"))return "Men’s Collection";
if(c=="Womens"||(c=="All"&&sex=="W"))return "Women’s Collection";
if(c=="All")return "All Products";
return (sex=="M"?"Men’s ":sex=="W"?"Women’s ":"")+c;
}
function sortCat(val){
go("cat/"+encodeURIComponent(catRoute.c)+"/"+encodeURIComponent(catRoute.sex||"")+"/"+encodeURIComponent(val));
}
function catPage(c,sex,sort){
catRoute={c:c,sex:sex||""};
var l=P.filter(function(p){return (c=="All"||c=="New"&&p[5]=="New"||c=="Hot"&&p[5]=="Hot"||p[2]==c||c=="Mens"&&p[3]=="M"||c=="Womens"&&p[3]=="W")&&(!sex||p[3]==sex)});
if(sort=="lo")l.sort(function(a,b){return a[4]-b[4]});if(sort=="hi")l.sort(function(a,b){return b[4]-a[4]});
var title=esc(catLabel(c,sex));
return '<div class="crumb"><a href="#home">Home</a> / '+title+'</div><h1 class="sec">'+title+'</h1><div class="bar"><span>'+l.length+' items</span><label class="visually-hidden" for="cat-sort">Sort products</label><select id="cat-sort" onchange="sortCat(this.value)"><option value="">Sort: Default</option><option value="lo"'+(sort=="lo"?" selected":"")+'>Price: Low to High</option><option value="hi"'+(sort=="hi"?" selected":"")+'>Price: High to Low</option></select></div>'+(l.length?grid(l):'<p>No products found.</p>')
}
