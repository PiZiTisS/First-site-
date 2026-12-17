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
  const data = await fetch("monsters.json");
  const cartes = await data.json();
  const mobs = document.querySelector(".cards")
  const barre = document.querySelector("#searchbar")
  const formulaire = document.querySelector("form")

  const afficher = () => {
    const recherche = barre.value.toLowerCase();
    mobs.innerHTML = "";

    cartes.forEach(c => {
      if (recherche === "" || c.nom === recherche) {
        let niv = ""
        let color = ""

        if (c.tier === 3){
          niv = "T3"
          color = "red"
        }else if (c.tier === 2){
          niv = "T2"
          color = "yellow"
        }else if (c.tier === 1){
          niv = "T1"
          color = "green"
        }

        mobs.innerHTML += `
        <div class="card ${niv}">
        <img class="mobimage" src = ${c.image}>
          <u><p class="lefttxt ${color}">Tier ${c.tier}</p></u>
          <h1>${c.nom}</h1>
          <p>PV : ${c.hp}</p>
          <p>${c.description}</p>
        </div>`;
      }
    });
  }

  afficher()

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    afficher()
  })
}

chargerCartes()
