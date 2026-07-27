/* =====================================
   VM SOFTWARE
   LANDING PAGE SCRIPT
===================================== */



/* =====================================
   MÁSCARA WHATSAPP
===================================== */


const phoneInput = document.getElementById("phone");


if(phoneInput){


phoneInput.addEventListener("input", function(e){


let value = e.target.value
.replace(/\D/g,"")
.substring(0,11);



if(value.length <= 10){


value = value.replace(
/(\d{2})(\d{4})(\d{0,4})/,
"($1) $2-$3"
);


}else{


value = value.replace(
/(\d{2})(\d{5})(\d{0,4})/,
"($1) $2-$3"
);


}


e.target.value = value;


});


}






/* =====================================
   ENVIO FORMULÁRIO
===================================== */


const form = document.getElementById("leadForm");



if(form){


form.addEventListener("submit", function(e){


e.preventDefault();



const name =
document.getElementById("name").value;



const company =
document.getElementById("company").value;



const city =
document.getElementById("city").value;



const phone =
document.getElementById("phone").value;



const objective =
document.getElementById("objective").value;



if(!name || !company || !city || !phone){


alert(
"Por favor, preencha todos os campos."
);


return;


}




/*
 META PIXEL
 EVENTO DE LEAD
*/


if(typeof fbq === "function"){


fbq(
"track",
"Lead"
);


}






/*
 MENSAGEM WHATSAPP
*/


const message = 

`Olá, VM Software! 🚀

Tenho interesse em criar uma Landing Page.

👤 Nome:
${name}

🏢 Empresa:
${company}

📍 Cidade:
${city}

📱 WhatsApp:
${phone}

🎯 Objetivo:
${objective}

Gostaria de receber mais informações.`;





const whatsapp =

"https://wa.me/5511932223533?text="

+
encodeURIComponent(message);






// abre WhatsApp


window.open(
whatsapp,
"_blank"
);





// limpa formulário


form.reset();



});


}










/* =====================================
   ANIMAÇÃO AO SCROLL
===================================== */


const observer = new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add(
"show"
);


}


});


},

{

threshold:0.15

}



);



document.querySelectorAll(
".card,.feature,.steps div,.form-box"
)
.forEach(
(el)=>{

el.classList.add("hidden-animation");

observer.observe(el);


}

);







/* =====================================
   FAQ DINÂMICO
===================================== */


document.querySelectorAll(".faq-question")
.forEach(button=>{


button.addEventListener(
"click",
()=>{


const answer =
button.nextElementSibling;


answer.classList.toggle(
"active"
);



button.classList.toggle(
"open"
);



});


});









/* =====================================
   CLIQUE BOTÕES CTA
===================================== */


document.querySelectorAll(
".btn-primary"
)
.forEach(button=>{


button.addEventListener(
"click",
()=>{


if(typeof fbq === "function"){


fbq(
"track",
"Contact"
);


}


});


});








/* =====================================
   SCROLL SUAVE LINKS INTERNOS
===================================== */


document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


anchor.addEventListener(
"click",
function(e){


const target =
document.querySelector(
this.getAttribute("href")
);



if(target){


e.preventDefault();


target.scrollIntoView({

behavior:"smooth"

});


}


});


});