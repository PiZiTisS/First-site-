const show = document.querySelectorAll(".here");
const edit = document.querySelectorAll(".edittext");


show.forEach(i => {
  i.addEventListener("click", () => {
    i.classList.toggle("hide");
  });
});

edit.forEach(a => {
  a.addEventListener("click", () => {
    if (a.textContent === "Voir l'affiche du jeu"){
        a.textContent = "Masquer l'affiche du jeu"
    }
    else if (a.textContent === "Masquer l'affiche du jeu"){
        a.textContent = "Voir l'affiche du jeu"
        }
  });
});


