import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Utilisateur simulé
  private user: { username: string; role: string } | null = null;

  // Simuler une connexion
  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin') {
      this.user = { username: 'admin', role: 'ADMIN' };
      return true;
    } else if (username === 'user' && password === 'user') {
      this.user = { username: 'user', role: 'USER' };
      return true;
    }
    return false;
  }

  // Déconnexion
  logout(): void {
    this.user = null;
  }

  // Vérifier si connecté
  isLoggedIn(): boolean {
    return this.user !== null;
  }

  // Obtenir le rôle
  getRole(): string | null {
    return this.user ? this.user.role : null;
  }

  // Vérifier si ADMIN
  isAdmin(): boolean {
    return this.user?.role === 'ADMIN';
  }

  // Obtenir le nom d'utilisateur
  getUsername(): string {
    return this.user ? this.user.username : '';
  }
}
