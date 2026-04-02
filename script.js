// NAVIGATION
function go(page) {
    window.location.href = page;
}

// LOGIN
function login() {
    let nom = document.getElementById("loginEmail").value;
    let mdp = document.getElementById("loginMdp").value;

    if (nom && mdp) {
        localStorage.setItem("connecte", "oui");
        window.location.href = "index.html";
    } else {
        alert("Remplis les champs !");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("connecte");
    window.location.href = "login.html";
}

// ===== ETUDIANTS =====
let etudiants = JSON.parse(localStorage.getItem("etudiants")) || [];

// ENREGISTRER
function enregistrer() {
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let matricule = document.getElementById("matricule").value;

    if (!nom || !prenom || !matricule) {
        alert("Remplis tous les champs !");
        return;
    }

    etudiants.push({ nom, prenom, matricule });
    localStorage.setItem("etudiants", JSON.stringify(etudiants));

    alert("Étudiant enregistré !");
}

// AFFICHER LISTE
function afficher() {
    let liste = document.getElementById("liste");
    if (!liste) return;

    liste.innerHTML = "";

    etudiants.forEach((e, i) => {
        liste.innerHTML += `
        <tr>
            <td>${e.nom}</td>
            <td>${e.prenom}</td>
            <td>${e.matricule}</td>
            <td>
                <button onclick="supprimer(${i})">🗑</button>
            </td>
        </tr>`;
    });
}

// SUPPRIMER (dans la liste)
function supprimer(i) {
    etudiants.splice(i, 1);
    localStorage.setItem("etudiants", JSON.stringify(etudiants));
    afficher();
}

// MODIFIER (via nom)
function modifier() {
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let matricule = document.getElementById("matricule").value;

    let index = etudiants.findIndex(e => e.nom === nom);

    if (index !== -1) {
        etudiants[index].prenom = prenom;
        etudiants[index].matricule = matricule;

        localStorage.setItem("etudiants", JSON.stringify(etudiants));
        alert("Modifié !");
    } else {
        alert("Étudiant non trouvé !");
    }
}

// SUPPRIMER (depuis input)
function supprimerInput() {
    let nom = document.getElementById("nom").value;

    etudiants = etudiants.filter(e => e.nom !== nom);

    localStorage.setItem("etudiants", JSON.stringify(etudiants));
    alert("Supprimé !");
}

// RECHERCHER
function rechercher() {
    let nom = document.getElementById("nom").value;

    let etu = etudiants.find(e => e.nom === nom);

    if (etu) {
        document.getElementById("prenom").value = etu.prenom;
        document.getElementById("matricule").value = etu.matricule;
    } else {
        alert("Introuvable !");
    }
}

// FILTRE (recherche dynamique)
function filtrer() {
    let val = document.getElementById("search").value.toLowerCase();
    let lignes = document.querySelectorAll("#liste tr");

    lignes.forEach(l => {
        let txt = l.textContent.toLowerCase();
        l.style.display = txt.includes(val) ? "" : "none";
    });
}

// AUTO LOAD
window.onload = function () {
    afficher();
};