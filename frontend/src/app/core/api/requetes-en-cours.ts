import { computed, Injectable, signal } from '@angular/core';

/** Nombre de requêtes vers l'API en cours : sert à montrer un indicateur de chargement (administration). */
@Injectable({ providedIn: 'root' })
export class RequetesEnCours {
  private readonly nombre = signal(0);
  readonly actives = computed(() => this.nombre() > 0);

  debut(): void {
    this.nombre.update((n) => n + 1);
  }

  fin(): void {
    this.nombre.update((n) => Math.max(0, n - 1));
  }
}
