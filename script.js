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


const chargerCartes = async() => {
  const data = await fetch("monstres.json");
  const cartes = await data.json();
  const mobs = document.querySelector(".cards")
  cartes.forEach(c => {
    mobs.innerHTML += `
    <div class="card">
    <h1>${c.nom}</h1>
    <p>PV : ${c.hp}<p>
    <p>${c.description}</p>
    </div>`;
 });
}
chargerCartes ();


