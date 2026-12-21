const API = 'http://127.0.0.1:8000/api/livres';
const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };

const form = document.getElementById('formLivre');
const corps = document.getElementById('corpsTable');

function afficherMessage(texte, type = 'success') {
  document.getElementById('alerte').innerHTML =
    `<div class="alert alert-${type} alert-dismissible fade show">${texte}
     <button class="btn-close" data-bs-dismiss="alert"></button></div>`;
}

async function chargerLivres() {
  try {
    const res = await fetch(API, { headers });
    const json = await res.json();
    corps.innerHTML = '';
    json.data.forEach(l => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${l.id}</td><td></td><td></td><td>${l.prix}</td><td>${l.quantite}</td>
        <td>
          <button class="btn btn-sm btn-warning me-1">Modifier</button>
          <button class="btn btn-sm btn-danger">Supprimer</button>
        </td>`;
      tr.children[1].textContent = l.titre;
      tr.children[2].textContent = l.auteur;
      tr.querySelector('.btn-warning').addEventListener('click', () => remplirFormulaire(l));
      tr.querySelector('.btn-danger').addEventListener('click', () => supprimerLivre(l.id));
      corps.appendChild(tr);
    });
  } catch (e) {
    afficherMessage('Impossible de contacter le serveur.', 'danger');
  }
}

function remplirFormulaire(l) {
  document.getElementById('livreId').value = l.id;
  document.getElementById('titre').value = l.titre;
  document.getElementById('auteur').value = l.auteur;
  document.getElementById('prix').value = l.prix;
  document.getElementById('quantite').value = l.quantite;
  document.getElementById('titreForm').textContent = 'Modifier le livre #' + l.id;
  window.scrollTo(0, 0);
}

function reinitialiser() {
  form.reset();
  document.getElementById('livreId').value = '';
  document.getElementById('titreForm').textContent = 'Ajouter un livre';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('livreId').value;
  const data = {
    titre: document.getElementById('titre').value.trim(),
    auteur: document.getElementById('auteur').value.trim(),
    prix: document.getElementById('prix').value,
    quantite: document.getElementById('quantite').value,
  };
  const modification = id !== '';
  try {
    const res = await fetch(modification ? `${API}/${id}` : API, {
      method: modification ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (res.ok) {
      afficherMessage(modification ? 'Livre modifié avec succès.' : 'Livre ajouté avec succès.');
      reinitialiser();
      chargerLivres();
    } else if (res.status === 422) {
      const erreurs = Object.values(json.errors).flat().join('<br>');
      afficherMessage(erreurs, 'danger');
    } else {
      afficherMessage(json.message || 'Erreur.', 'danger');
    }
  } catch (err) {
    afficherMessage('Erreur réseau.', 'danger');
  }
});

async function supprimerLivre(id) {
  if (!confirm('Voulez-vous vraiment supprimer ce livre ?')) return;
  try {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE', headers });
    const json = await res.json();
    if (res.ok) {
      afficherMessage(json.message);
      chargerLivres();
    } else {
      afficherMessage(json.message || 'Erreur.', 'danger');
    }
  } catch (err) {
    afficherMessage('Erreur réseau.', 'danger');
  }
}

document.getElementById('btnAnnuler').addEventListener('click', reinitialiser);
chargerLivres();