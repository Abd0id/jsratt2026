const Emplacements = [
    { id: 1, nom: " Salon " },
    { id: 2, nom: " Cuisine " },
    { id: 3, nom: " Chambre " }
];

const appareils = [
    {
        id: 501, nom: " Television ", puissanceWatts: 150, allume: true
        , idEmplacement: 1, categorie: " Multimedia "
    },
    {
        id: 502, nom: " Radiateur Salon ", puissanceWatts: 2000, allume:
            false, idEmplacement: 1, categorie: " Chauffage "
    },
    {
        id: 503, nom: " Four Electrique ", puissanceWatts: 3000, allume:
            true, idEmplacement: 2, categorie: " Cuisine "
    },
    {
        id: 504, nom: " Refrigerateur ", puissanceWatts: 200, allume:
            true, idEmplacement: 2, categorie: " Cuisine "
    },
    {
        id: 505, nom: " Lampe de Chevet ", puissanceWatts: 15, allume:
            true, idEmplacement: 3, categorie: " Eclairage "
    },
    {
        id: 506, nom: " Radiateur Chambre ", puissanceWatts: 1000, allume:
            true, idEmplacement: 3, categorie: " Chauffage "
    }
];

// - - - - - - - --- ---- --- --- --- --- ---- --- --- --- --- ---- -
// Question 1 : Appareils allumes
// - - - - - - - --- ---- --- --- --- --- ---- --- --- --- --- ---- -
function obtenirAppareilsAllumes(appareils) {
    let appareilsAllumes = [];
    appareils.forEach(appareil => {
        if (appareil.allume === true) {
            appareilsAllumes.push(appareil);
        }
    });
    return appareilsAllumes;
}


// - - - - - - - --- ---- --- --- --- --- ---- --- --- --- --- ---- -
// Question 2 : Consommation electrique d ’ une Emplacement donnee
// - - - - - - - ---- --- --- --- --- ---- --- --- --- --- ---- --- -
function calculerConsommationEmplacement(idEmplacement, appareils) {
    let consom = 0;
    appareils.forEach(appareil => {
        if (appareil.idEmplacement === idEmplacement) {
            consom += appareil.puissanceWatts;
        }
    });
    return consom;
}


// - - - - - - - ---- --- --- --- --- ---- --- --- --- --- ---- --- -
// Question 3 : Emplacement consommant le plus de Watts
// - - - - - - - ---- --- --- --- --- ---- --- --- --- --- ---- --- -
function obtenirEmplacementPlusEnergivore(Emplacements, appareils) {
    let appareilsconsom = []; //[{ id : 2 , nom : ’ Cuisine ’,consom:3200 }...]
    let plusconsom;
    appareils.forEach(appareil => {
        let found = 0;
        appareilsconsom.forEach(appareilconsom => {
            if (appareil.idEmplacement === appareilconsom.id) {
                appareilconsom.consom += appareil.puissanceWatts
                found = 1;
            }
        });

        if (!found) {
            appareilsconsom.push({ id: appareil.idEmplacement, nom: appareil.nom, consom: appareil.puissanceWatts })
        }
    });
    let max = 0;
    appareilsconsom.forEach(appareilconsom => {
        if (appareilconsom.consom > max) {
            max = appareilconsom.consom;
        }
    });
    appareilsconsom.forEach(appareilconsom => {
        if (appareilconsom.consom === max) {
            plusconsom = appareilconsom;
        }
    });
    Emplacements.forEach(Emplacement => {
        if (plusconsom.id === Emplacement.id) {
            plusconsom.nom = Emplacement.nom;
        }

    });
    return plusconsom;
}


// - - - - - - - ---- --- --- --- --- ---- --- --- --- --- ---- --- -
// Question 4 : Appareils allumes d ’ une categorie donnee
// - - - - - - - ---- --- --- --- --- ---- --- --- --- --- ---- --- -
function obtenirAppareilsParCategorie(appareils, categorie) {
    let appareilParCatego = [];
    appareils.forEach(appareil => {
        if (appareil.categorie === categorie && appareil.allume === true) {
            appareilParCatego.push(appareil);
        }
    });
    return appareilParCatego;
}


// - - - - - - - ---- --- --- --- --- ---- --- --- --- --- ---- --- -
// Validation & Appels de Test
// - - - - - - - ---- --- --- --- --- ---- --- --- --- --- ---- --- -

// console.log(" --- Q1 : Appareils Allumes ---");
// console.log(obtenirAppareilsAllumes(appareils).map(a => a.nom));

// console.log(" \n - - - Q2 : Consommation Cuisine ( ID 2) ---");
// console.log(calculerConsommationEmplacement(2, appareils) + " Watts ");

// console.log(" \n - - - Q2 : Consommation Chambre ( ID 3) ---");
// console.log(calculerConsommationEmplacement(3, appareils) + " Watts ");

// console.log(" \n - - - Q3 : Emplacement la plus energivore ---");
// console.log(obtenirEmplacementPlusEnergivore(Emplacements, appareils));

console.log(" \n - - - Q4 : Appareils de Chauffage allumes ---");
console.log(obtenirAppareilsParCategorie(appareils, " Chauffage "));

// console.log(" \n - - - Q4 ( Suite ) : Appareils de Cuisine allumes ---");
// console.log(obtenirAppareilsParCategorie(appareils, " Cuisine ").map(a = >
//     a.nom));