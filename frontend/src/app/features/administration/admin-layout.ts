import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { provideTranslocoLang, TranslocoPipe } from '@jsverse/transloco';
import { RequetesEnCours } from '../../core/api/requetes-en-cours';
import { ErreursLectureAdmin } from './services/erreurs-lecture';

/** L'administration reste en français et de gauche à droite, quelle que soit la langue du site. */
@Component({
  selector: 'app-admin-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, TranslocoPipe],
  providers: [provideTranslocoLang('fr')],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="admin" lang="fr" dir="ltr">
      <nav [attr.aria-label]="'admin.navigation' | transloco">
        <a routerLink="/admin" routerLinkActive="actif" [routerLinkActiveOptions]="{ exact: true }">
          {{ 'admin.bord.titre' | transloco }}
        </a>
        <a routerLink="/admin/reclamations" routerLinkActive="actif">
          {{ 'pages.reclamations' | transloco }}
        </a>
        <a routerLink="/admin/annuaire" routerLinkActive="actif">
          {{ 'pages.annuaire' | transloco }}
        </a>
        <a routerLink="/admin/signalements" routerLinkActive="actif">
          {{ 'pages.signalements' | transloco }}
        </a>
        <a routerLink="/admin/journal" routerLinkActive="actif">
          {{ 'pages.journal' | transloco }}
        </a>
      </nav>
      <!-- L'indicateur reste dans .contenu : la grille n'a que deux colonnes (menu, contenu). -->
      <div class="contenu" [attr.aria-busy]="chargement()">
        <p class="chargement" role="status" aria-live="polite">
          @if (chargement()) {
            {{ 'etat.chargement.titre' | transloco }}
          }
        </p>
        @if (erreur(); as code) {
          <p class="erreur" role="alert">
            {{ 'admin.erreurLecture.' + code | transloco }}
            @if (code === 'session') {
              <a routerLink="/compte/connexion" [queryParams]="{ retour: '/admin' }">
                {{ 'admin.erreurLecture.reconnecter' | transloco }}
              </a>
            }
          </p>
        }
        <router-outlet />
      </div>
    </div>
  `,
  styles: `
    .chargement {
      min-block-size: 1.5em;
      margin: 0;
      color: var(--texte-secondaire);
    }
    /* Le site peut être en arabe : l'administration garde les polices du français. */
    .erreur {
      margin-block-end: var(--e-3);
      padding: var(--e-3);
      border: 2px solid var(--erreur, currentColor);
      border-radius: var(--rayon-petit);
    }
    .erreur a {
      display: inline;
      min-block-size: 0;
      padding: 0;
      color: var(--lien);
      text-decoration: underline;
    }
    .admin {
      --police-titre: 'Bricolage Grotesque', system-ui, sans-serif;
      --police-texte: 'IBM Plex Sans', system-ui, sans-serif;

      display: grid;
      gap: var(--e-4);
      font-family: var(--police-texte);
      max-inline-size: 1240px;
      margin-inline: auto;
    }

    nav {
      display: flex;
      gap: var(--e-1);
      overflow-x: auto;
    }

    a {
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      min-block-size: var(--cible-tactile);
      padding-inline: var(--e-3);
      font-weight: 600;
      color: var(--texte);
      text-decoration: none;
      border-radius: var(--rayon-petit);
    }

    a:hover {
      background: var(--contour-survol);
    }

    a.actif {
      color: var(--tonal-texte);
      background: var(--tonal);
    }

    .contenu {
      min-inline-size: 0;
    }

    @media (min-width: 960px) {
      .admin {
        grid-template-columns: 220px minmax(0, 1fr);
      }

      nav {
        flex-direction: column;
        overflow: visible;
      }
    }
  `,
})
export class AdminLayout {
  /** Données de l'API en cours de chargement (l'annuaire compte environ 4 000 fiches). */
  protected readonly chargement = inject(RequetesEnCours).actives;
  /** Cause de la dernière lecture en échec ; effacée à chaque changement de page (nouvel essai). */
  private readonly erreurs = inject(ErreursLectureAdmin);
  protected readonly erreur = this.erreurs.erreur.asReadonly();

  constructor() {
    inject(Router).events.pipe(takeUntilDestroyed()).subscribe((e) => {
      if (e instanceof NavigationStart) this.erreurs.erreur.set(null);
    });
  }
}
