import { Injectable } from '@angular/core';
import { Produit } from '../modele/produit.model';
import { CategorieService } from './categorie.service';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  private produits: Produit[] = [
    { id: 1, nom: 'Ordinateur portable', prix: 1200, quantite: 10, categorieId: 1, categorieNom: '🖥️ Électronique' },
    { id: 2, nom: 'T-shirt coton', prix: 25, quantite: 50, categorieId: 2, categorieNom: '👕 Vêtements' },
    { id: 3, nom: 'Clavier mécanique', prix: 89, quantite: 30, categorieId: 1, categorieNom: '🖥️ Électronique' },
    { id: 4, nom: 'Chaise de bureau', prix: 199, quantite: 15, categorieId: 4, categorieNom: '🏠 Maison' },
    { id: 5, nom: 'Ballon de foot', prix: 35, quantite: 0, categorieId: 5, categorieNom: '⚽ Sport' },
    { id: 6, nom: 'Roman policier', prix: 12, quantite: 5, categorieId: 6, categorieNom: '📚 Livres' }
  ];
  private nextId = 7;

  constructor(private categorieService: CategorieService) { }

  getProduits(): Produit[] {
    return this.produits;
  }

  getProduitById(id: number): Produit | undefined {
    return this.produits.find(p => p.id === id);
  }

  ajouterProduit(produit: Produit): void {
    produit.id = this.nextId++;
    const cat = this.categorieService.getCategorieById(produit.categorieId);
    produit.categorieNom = cat ? cat.nom : 'Inconnue';
    this.produits.push(produit);
  }

  modifierProduit(produitModifie: Produit): void {
    const index = this.produits.findIndex(p => p.id === produitModifie.id);
    if (index !== -1) {
      const cat = this.categorieService.getCategorieById(produitModifie.categorieId);
      produitModifie.categorieNom = cat ? cat.nom : 'Inconnue';
      this.produits[index] = { ...produitModifie };
    }
  }

  supprimerProduit(id: number): void {
    this.produits = this.produits.filter(p => p.id !== id);
  }
}
