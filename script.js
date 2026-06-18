


/* ANIMACIÓN DE ENTRADA */

const cards = document.querySelectorAll(".card");

window.addEventListener("load",()=>{

  cards.forEach((card,index)=>{

    setTimeout(()=>{

      card.classList.add("show");

    },index * 250);

  });

});

/* EFECTO 3D */

cards.forEach(card=>{

  const spotlight = card.querySelector(".spotlight");

  card.addEventListener("mousemove",(e)=>{

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    /* spotlight */

    spotlight.style.left = (x - 150) + "px";
    spotlight.style.top = (y - 150) + "px";

    /* centro */

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    /* rotación */

    const rotateY = (x - centerX) / 8;
    const rotateX = -(y - centerY) / 8;

    card.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-20px)
      scale(1.07)
    `;
  });

  card.addEventListener("mouseleave",()=>{

    card.style.transform = `
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
      scale(1)
    `;

  });

});

/* FONDO REACTIVO */

document.addEventListener("mousemove",(e)=>{

  document.documentElement
  .style
  .setProperty("--x",e.clientX + "px");

  document.documentElement
  .style
  .setProperty("--y",e.clientY + "px");

});

/* DARK MODE */

document
.querySelector(".toggle-dark")
.addEventListener("click",()=>{

  document.body.classList.toggle("dark");

});




