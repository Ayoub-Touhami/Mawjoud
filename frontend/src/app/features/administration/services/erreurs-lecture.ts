import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { codeErreur, statutHttp } from '../../../core/api/api';

export type ErreurLecture = 'session' | 'trop' | 'reseau' | 'indisponible';

/**
 * Dernière lecture de l'administration en échec. Les pages gardent une liste vide (repli), le cadre de
 * l'administration affiche la cause : sans elle, « 0 fiches » ressemblait à un annuaire vide.
 */
@Injectable({ providedIn: 'root' })
export class ErreursLectureAdmin {
  readonly erreur = signal<ErreurLecture | null>(null);

  /** Pour catchError : note la cause et rend la valeur de repli. */
  repli<T>(valeur: T): (e: unknown) => Observable<T> {
    return (e) => {
      this.erreur.set(cause(e));
      return of(valeur);
    };
  }
}

function cause(e: unknown): ErreurLecture {
  if (codeErreur(e) === 'reseau') return 'reseau';
  const statut = statutHttp(e);
  if (statut === 401 || statut === 403) return 'session';
  if (statut === 429) return 'trop';
  return 'indisponible';
}
