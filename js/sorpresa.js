const btnComenzar =
document.getElementById("btnComenzar");

const zonaPistas =
document.getElementById("zonaPistas");

const modal =
document.getElementById("modal");

const tituloPista =
document.getElementById("tituloPista");

const textoPista =
document.getElementById("textoPista");

const continuar =
document.getElementById("continuar");

const sobres =
document.querySelectorAll(".sobre");

let pistaActual = 0;

const pistas = [

{
titulo:"🐾 Pista #1",

texto:`
Es algo que puedes guardar.

No se marchita con el tiempo.

Y está hecho para revivir recuerdos.
`
},

{
titulo:"🐾 Pista #2",

texto:`
Tiene relación con un personaje
muy especial que sé que te gusta
muchísimo.
`
},

{
titulo:"🐾 Pista #3",

texto:`
No es un juguete.

No es ropa.

Pero está lleno de pequeñas cosas
que puedes reunir.
`
},

{
titulo:"🐾 Pista #4",

texto:`
Mientras más completo esté,
más bonito se vuelve.
`
},

{
titulo:"❤️ Pista Final",

texto:`
Quizás necesites paciencia,
porque las mejores colecciones
no se completan en un solo día.
`
}

];

btnComenzar.addEventListener("click",()=>{

    zonaPistas.style.display="block";

    btnComenzar.style.display="none";

    document.querySelector(".hero p")
    .innerHTML=
    "Haz clic en el primer sobre ❤️";

});

sobres.forEach((sobre,index)=>{

    sobre.addEventListener("click",()=>{

        if(
            sobre.classList.contains(
            "bloqueado"
            )
        ){
            return;
        }

        pistaActual=index;

        tituloPista.innerHTML=
        pistas[index].titulo;

        textoPista.innerHTML=
        pistas[index].texto;

        modal.style.display="flex";
    });

});

continuar.addEventListener("click",()=>{

    modal.style.display="none";

    if(
        pistaActual <
        sobres.length-1
    ){

        sobres[
        pistaActual+1
        ].classList.remove(
        "bloqueado"
        );

    }

    if(
        pistaActual === 4
    ){

        setTimeout(()=>{

            mostrarFinal();

        },500);
    }

});

function mostrarFinal(){

    modal.style.display="flex";

    tituloPista.innerHTML=
    "🎁 ¡Ya casi lo descubres!";

    textoPista.innerHTML=
    `
    La respuesta la descubrirás
    cuando tengas el regalo
    en tus manos ❤️
    `;

    continuar.innerHTML=
    "❤️";
}

