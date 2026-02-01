const formProduit = document.getElementById('formProduit');

const imageProduit = document.getElementById('image').value;

const divnoti = document.getElementById('divnoti');
divnoti.style.display = 'none';

formProduit.addEventListener('submit', async (e) => {
  try {
    e.preventDefault();
    const nouveauProduit = {
      id: crypto.randomUUID(),
      nom: document.getElementById('nom').value,
      prix: document.getElementById('prix').value,
      image: document.getElementById('image').value,
      stock: document.getElementById('stock').value,
      categorie: document.getElementById('categorie').value,
      description: document.getElementById('description').value,
    };

    const reponse = await axios.post('http://localhost:3000/produits', nouveauProduit);
    if (reponse.status === 201) {
      await getProduits();
      divnoti.style.display = 'block';
      setTimeout(() => {
        divnoti.style.display = 'none';
      }, 3000);
    }
  } catch (error) {
    console.log(error);
    alert('Une erreur est survenue de notre part');
  }
});

const getProduits = async () => {
  try {
    const res = await axios.get('http://localhost:3000/produits');
    const produits = res.data;

    const lesProduits = document.getElementById('lesProduits');

    produits.forEach((produit) => {
      lesProduits.innerHTML += `
      <tr>
        <td>${produit.prix} FCFA</td>
        <td>${produit.stock}</td>
        <td>${produit.nom}</td>
        <td>${produit.categorie}</td>
        <td><button class="btn btn-outline btn-error px-2 h-7">Supprimer</button></td>
      </tr>
      `;
    });
  } catch (error) {
    console.log(error);
  }
};
getProduits();

const contProduits = document.getElementById('contProduits');
const contCommandes = document.getElementById('contCommandes');
const btnCommandes = document.getElementById('btnCommandes');
const btnProduits = document.getElementById('btnProduits');
btnCommandes.addEventListener('click', () => {
  contProduits.classList.add('hidden');
  contCommandes.classList.remove('hidden');
});

btnProduits.addEventListener('click', () => {
  contCommandes.classList.add('hidden');
  contProduits.classList.remove('hidden');
});
