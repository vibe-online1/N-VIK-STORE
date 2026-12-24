const products=[
{
name:"Afnan 9PM Rebel",
brand:"AFNAN",
image:"assets/afnan-9pm-rebel.jpeg",
description:"Яскравий сучасний аромат із виразним характером. Для тих, хто любить привертати увагу."
},
{
name:"The Most Wanted",
brand:"AZZARO",
image:"assets/azzaro-the-most-wanted.jpeg",
description:"Ефектний аромат із насиченим, елегантним образом. Створений для особливих моментів."
},
{
name:"Le Beau Le Parfum",
brand:"JEAN PAUL GAULTIER",
image:"assets/jpg-le-beau.jpeg",
description:"Впізнаваний флакон і виразна тропічна естетика. Аромат для тих, хто обирає індивідуальність."
},
{
name:"Liquid Brun",
brand:"FRENCH AVENUE",
image:"assets/liquid-brun.jpeg",
description:"Теплий образ у золотисто-коричневому оформленні. Вибір для любителів насиченої парфумерної естетики."
},
{
name:"Le Male Le Parfum",
brand:"JEAN PAUL GAULTIER",
image:"assets/jpg-le-male-le-parfum.jpeg",
description:"Елегантний темний флакон із золотистими деталями. Стриманий і впевнений стиль."
},
{
name:"Intense",
brand:"COLLECTION",
image:"assets/intense.jpeg",
description:"Лаконічний аромат із виразною подачею. Назву та характеристики можна уточнити перед продажем."
},
{
name:"Gentleman Réserve Privée",
brand:"GIVENCHY",
image:"assets/givenchy-gentleman.jpeg",
description:"Вишуканий дизайн флакону та класичний характер колекції Gentleman."
},
{
name:"Y Eau de Parfum",
brand:"YVES SAINT LAURENT",
image:"assets/ysl-y-edp.jpeg",
description:"Сучасний мінімалістичний дизайн для тих, хто цінує стриману елегантність."
},
{
name:"Le Beau Gold Edition",
brand:"JEAN PAUL GAULTIER",
image:"assets/jpg-le-beau-gold.jpeg",
description:"Золотисте оформлення, яке додає колекції особливого преміального вигляду."
}
];

let cart=[];
const container=document.getElementById("products");

function render(){
container.innerHTML=products.map((p,i)=>`
<div class="product">
<img src="${p.image}" alt="${p.name}">
<p>${p.brand}</p>
<h3>${p.name}</h3>
<p>${p.description}</p>
<button onclick="addToCart(${i})">ДОДАТИ ДО КОШИКА</button>
</div>`).join("");
}

function addToCart(i){
cart.push(products[i]);
document.getElementById("count").textContent=cart.length;
document.getElementById("cartItems").innerHTML=
cart.map(p=>`<p>${p.name}</p>`).join("");
}

document.getElementById("menuButton").onclick=()=>{
document.getElementById("menu").classList.toggle("active");
};

document.getElementById("cartButton").onclick=()=>{
document.getElementById("cart").classList.add("active");
};

document.getElementById("closeCart").onclick=()=>{
document.getElementById("cart").classList.remove("active");
};

render();
