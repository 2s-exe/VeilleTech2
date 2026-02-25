// Afficher la date du jour
        let date = new Date();
        document.getElementById("date").innerHTML = 
            "Date : " + date.toLocaleDateString();

        // Fonction pour changer la couleur du titre
        function changerCouleur() {
            let titre = document.getElementById("titre");

            if (titre.style.color === "darkblue") {
                titre.style.color = "darkred";
            } else {
                titre.style.color = "darkblue";
            }
        }

        // Fonction pour afficher / masquer une section
        function toggleSection(element) {
            let contenu = element.nextElementSibling;

            if (contenu.style.display === "none") {
                contenu.style.display = "block";
            } else {
                contenu.style.display = "none";
            }
        }