const productos = [

{

marca:"MilkTiwns",

nombre:"Cappucino oreo",

precio:70,

antes:80,

imagen:"Media/Milktiwns/Producto1.jpeg",

descuento:"-15%"

},

{

marca:"MilkTiwns",

nombre:"Tres leche",

precio:80.00,

antes:100.00,

imagen:"Media/Milktiwns/Producto2.jpeg",

descuento:"-15%"

},

{

marca:"MilkTiwns",

nombre:"Oreo",

precio:70.00,

antes:100.00,

imagen:"Media/Milktiwns/Producto3.jpeg",

descuento:"-15%"

},

{

marca:"MilkTiwns",

nombre:"Choco Maní",

precio:70.00,

antes:100.00,

imagen:"Media/Milktiwns/Producto4.jpeg",

descuento:"-15%"

},

{

marca:"MilkTiwns",

nombre:"Cocoa",

precio:20.00,

antes:100.00,

imagen:"Media/Milktiwns/Producto5.jpeg",

descuento:"-15%"

},

{
marca:"MilkTiwns",

nombre:"Cocoa",

precio:20,

antes:100.00,

imagen:"Media/Milktiwns/Producto6.jpeg",

descuento:"-15%"

}

];

const contenedor=document.getElementById("products");

productos.forEach(p=>{

contenedor.innerHTML+=`

<div class="product">

<div class="discount">${p.descuento}</div>

<div class="favorite">

<i class="fa-regular fa-heart"></i>

</div>

<img src="${p.imagen}" alt="">

<div class="info">

<div class="brand">${p.marca}</div>

<div class="title">${p.nombre}</div>

<div class="stars">

★★★★★

</div>

<div class="price">

<span class="old">$${p.antes}</span>

<span class="new">C$${p.precio}</span>

</div>

<button class="buy">

Agregar al carrito

</button>

</div>

</div>

`;

});

document.querySelectorAll(".favorite").forEach(btn=>{

btn.onclick=()=>{

btn.classList.toggle("active");

}

});

document.querySelectorAll(".buy").forEach(btn=>{

btn.onclick=()=>{

btn.innerHTML="✔ Agregado";

btn.style.background="#2e7d32";

setTimeout(()=>{

btn.innerHTML="Agregar al carrito";

btn.style.background="";

},1500);

}

});

/*==========================
SLIDER AUTOMÁTICO
==========================*/

const slider = document.querySelector(".brand-slider");

let posicion = 0;

setInterval(() => {

    posicion += 205;

    if (posicion >= slider.scrollWidth - slider.clientWidth) {

        posicion = 0;

    }

    slider.scrollTo({

        left: posicion,

        behavior: "smooth"

    });

},2500);


/*==========================
ANIMACIÓN SCROLL
==========================*/

const elementos=document.querySelectorAll(".product,.offer,.article,.brand-card");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

elementos.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition=".6s";

observer.observe(el);

});

/*=========================
CARRITO
=========================*/

let carrito=[];

const panel=document.getElementById("cartPanel");
const overlay=document.getElementById("overlay");
const cartItems=document.getElementById("cartItems");
const total=document.getElementById("cartTotal");

function abrirCarrito(){

panel.classList.add("open");
overlay.classList.add("show");

}

function cerrarCarrito(){

panel.classList.remove("open");
overlay.classList.remove("show");

}

document.getElementById("closeCart").onclick=cerrarCarrito;
overlay.onclick=cerrarCarrito;

document.querySelector(".fa-cart-shopping").onclick=abrirCarrito;


/*=========================
BOTONES COMPRAR
=========================*/

document.querySelectorAll(".buy").forEach((btn,index)=>{

btn.addEventListener("click",()=>{

carrito.push(productos[index]);

actualizarCarrito();

mostrarToast("Producto agregado");

});

});


function actualizarCarrito(){

cartItems.innerHTML="";

let suma=0;

carrito.forEach(item=>{

suma+=item.precio;

cartItems.innerHTML+=`

<div class="cart-item">

<div>

<strong>${item.nombre}</strong>

<br>

$${item.precio}

</div>

</div>

`;

});

total.innerHTML="$"+suma.toFixed(2);

localStorage.setItem("carrito",JSON.stringify(carrito));

}


/*=========================
CARGAR LOCALSTORAGE
=========================*/

const guardado=localStorage.getItem("carrito");

if(guardado){

carrito=JSON.parse(guardado);

actualizarCarrito();

}


/*=========================
TOAST
=========================*/

function mostrarToast(texto){

const toast=document.getElementById("toast");

toast.innerHTML=texto;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2000);

}


/*=========================
VOLVER ARRIBA
=========================*/

const topBtn=document.getElementById("backTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.classList.add("show");

}else{

topBtn.classList.remove("show");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


/*=========================
BUSCADOR
// =========================*/

// const buscador=document.querySelector(".search input");

// buscador.addEventListener("keyup",()=>{

// const texto=buscador.value.toLowerCase();

// document.querySelectorAll(".product").forEach(card=>{

// const nombre=card.querySelector(".title").innerText.toLowerCase();

// card.style.display=nombre.includes(texto) ? "block":"none";

// });

// });