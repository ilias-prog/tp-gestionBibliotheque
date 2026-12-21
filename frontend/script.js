
// URL de notre API Laravel
const API_URL = "http://127.0.0.1:8000/api/livres";

// Charger les livres au démarrage
document.addEventListener("DOMContentLoaded", function () {
    getLivres();
});


// 1. Afficher tous les livres
async function getLivres() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Erreur de chargement");
        }

        const livres = result.data;
        const table = document.getElementById("livresTable");

        table.innerHTML = "";

        livres.forEach(livre => {
            table.innerHTML += `
                <tr>
                    <td>${livre.id}</td>
                    <td>${escapeHTML(livre.titre)}</td>
                    <td>${escapeHTML(livre.auteur)}</td>
                    <td>${livre.prix} DH</td>
                    <td>${livre.quantite}</td>

                    <td>
                        <button
                            class="btn btn-warning btn-sm me-1"
                            onclick="editLivre(${livre.id})">
                            Modifier
                        </button>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="deleteLivre(${livre.id})">
                            Supprimer
                        </button>
                    </td>
                </tr>
            `;
        });

        if (livres.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        Aucun livre disponible
                    </td>
                </tr>
            `;
        }

    } catch (error) {
        showMessage("Erreur : " + error.message, "danger");
    }
}


// Échapper le contenu texte affiché dans le tableau
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}


// 2. Préparer l'ajout d'un livre
function prepareAdd() {
    document.getElementById("livreForm").reset();
    document.getElementById("livreId").value = "";
    document.getElementById("modalTitle").textContent = "Ajouter un livre";
}


// 3. Ajouter ou modifier un livre
document.getElementById("livreForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const id = document.getElementById("livreId").value;

    const livre = {
        titre: document.getElementById("titre").value.trim(),
        auteur: document.getElementById("auteur").value.trim(),
        prix: document.getElementById("prix").value,
        quantite: document.getElementById("quantite").value
    };

    try {
        let url = API_URL;
        let method = "POST";

        if (id) {
            url = `${API_URL}/${id}`;
            method = "PUT";
        }

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(livre)
        });

        const result = await response.json();

        if (!response.ok) {
            const errors = result.errors
                ? Object.values(result.errors).flat().join(" | ")
                : result.message;

            throw new Error(errors || "Erreur lors de l'enregistrement");
        }

        showMessage(result.message, "success");

        document.getElementById("livreForm").reset();

        const modalElement = document.getElementById("livreModal");
        const modal = bootstrap.Modal.getInstance(modalElement);
        modal.hide();

        getLivres();

    } catch (error) {
        showMessage(error.message, "danger");
    }
});


// 4. Modifier un livre
async function editLivre(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            headers: {
                "Accept": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Livre introuvable");
        }

        const livre = result.data;

        document.getElementById("livreId").value = livre.id;
        document.getElementById("titre").value = livre.titre;
        document.getElementById("auteur").value = livre.auteur;
        document.getElementById("prix").value = livre.prix;
        document.getElementById("quantite").value = livre.quantite;

        document.getElementById("modalTitle").textContent = "Modifier un livre";

        const modal = new bootstrap.Modal(
            document.getElementById("livreModal")
        );

        modal.show();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}


// 5. Supprimer un livre
async function deleteLivre(id) {
    const confirmation = confirm(
        "Voulez-vous vraiment supprimer ce livre ?"
    );

    if (!confirmation) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Accept": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Erreur de suppression");
        }

        showMessage(result.message, "success");

        getLivres();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}


// 6. Afficher les messages
function showMessage(message, type) {
    const messageDiv = document.getElementById("message");

    const alert = document.createElement("div");
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.setAttribute("role", "alert");
    alert.textContent = message;

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "btn-close";
    closeButton.setAttribute("data-bs-dismiss", "alert");
    closeButton.setAttribute("aria-label", "Close");

    alert.appendChild(closeButton);

    messageDiv.replaceChildren(alert);
}
