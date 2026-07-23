/*=========================================================
 SWEET HARU LANDING PAGE
 EMAILJS + GUIA PDF
=========================================================*/


const EMAILJS_PUBLIC_KEY = "LkjogAHe7Eey66acp";

const EMAILJS_SERVICE_ID = "service_8go258t";

const EMAILJS_TEMPLATE_ID = "template_qierh8q";


emailjs.init(EMAILJS_PUBLIC_KEY);



/*==============================
 CUENTA REGRESIVA
==============================*/


const fechaFinal = new Date();

fechaFinal.setDate(
fechaFinal.getDate()+3
);



function actualizarContador(){


const ahora = new Date();

const diferencia =
fechaFinal - ahora;



if(diferencia <=0)return;



const dias =
Math.floor(
diferencia/(1000*60*60*24)
);


const horas =
Math.floor(
(diferencia%(1000*60*60*24))
/
(1000*60*60)
);



const minutos =
Math.floor(
(diferencia%(1000*60*60))
/
(1000*60)
);



const segundos =
Math.floor(
(diferencia%(1000*60))
/
1000
);



document.getElementById("days").textContent=dias;
document.getElementById("hours").textContent=horas;
document.getElementById("minutes").textContent=minutos;
document.getElementById("seconds").textContent=segundos;


}


setInterval(actualizarContador,1000);

actualizarContador();





/*==============================
 USUARIOS EN VIVO
==============================*/


const usuarios =
document.getElementById("liveUsers");


let cantidad=42;



setInterval(()=>{


if(usuarios){

cantidad += Math.floor(Math.random()*5)-2;


if(cantidad<20)
cantidad=25;


usuarios.textContent=cantidad;


}


},4000);





/*==============================
 FORMULARIO EMAILJS
==============================*/


const formulario =
document.getElementById("leadForm");


const mensaje =
document.getElementById("formMessage");



if(formulario){


formulario.addEventListener(
"submit",
function(e){


e.preventDefault();



const boton =
document.querySelector(".btn-submit");



const nombre =
document.getElementById("nombre").value;



const correo =
document.getElementById("correo").value;




boton.disabled=true;


boton.innerHTML=
"🌸 Enviando guía...";



const datos={


nombre:nombre,


correo:correo,


regalo:
"https://drive.google.com/file/d/15arbEmFwq5HbW0-ffeGGMlOb_2JRLwQQ/view?usp=sharing"


};



emailjs.send(

EMAILJS_SERVICE_ID,

EMAILJS_TEMPLATE_ID,

datos

)



.then(()=>{



mensaje.innerHTML=`

<div class="success-message">

<h3>
🌸 ¡Gracias ${nombre}!
</h3>

<p>
Tu guía Sweet Haru fue enviada correctamente.
</p>

<p>
📩 Revisa tu correo electrónico.
</p>

</div>

`;



boton.innerHTML=
"🌸 GUÍA ENVIADA";



formulario.reset();



})



.catch(error=>{


console.log(error);



mensaje.innerHTML=`

<div class="error-message">

<h3>
❌ Error
</h3>

<p>
No se pudo enviar la guía.
</p>

</div>

`;



boton.disabled=false;


boton.innerHTML=
"🌸 ¡QUIERO MI GUÍA GRATIS!";



});



});


}





console.log(
"🌸 Sweet Haru funcionando correctamente"
);

console.log(
"📩 EmailJS conectado"
);