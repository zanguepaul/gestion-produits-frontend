import { Injectable } from '@angular/core';
import { Categorie } from '../modele/categorie.model';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {

  private categories: Categorie[] = [
    { id: 1, nom: '🖥️ Électronique', description: 'Ordinateurs, téléphones, etc.' },
    { id: 2, nom: '👕 Vêtements', description: 'Habits, chaussures, accessoires' },
    { id: 3, nom: '🍎 Alimentation', description: 'Produits alimentaires' },
    { id: 4, nom: '🏠 Maison', description: 'Meubles, décoration' },
    { id: 5, nom: '⚽ Sport', description: 'Équipement sportif' },
    { id: 6, nom: '📚 Livres', description: 'Livres et magazines' }
  ];

  getCategories(): Categorie[] {
    return this.categories;
  }

  getCategorieById(id: number): Categorie | undefined {
    return this.categories.find(c => c.id === id);
  }
}
