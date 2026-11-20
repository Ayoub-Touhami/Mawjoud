import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

/** Mentions légales : éditeur (projet étudiant), hébergement, données personnelles, cartes. */
@Component({
  selector: 'app-mentions-legales-page',
  imports: [RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="mentions">
      <h1>{{ 'pages.mentions' | transloco }}</h1>
      @for (bloc of blocs; track bloc) {
        <section>
          <h2>{{ 'mentions.' + bloc + '.titre' | transloco }}</h2>
          <p>{{ 'mentions.' + bloc + '.texte' | transloco }}</p>
        </section>
      }
      <p><a routerLink="/contact">{{ 'pages.contact' | transloco }}</a></p>
    </article>
  `,
  styles: `
    .mentions {
      max-inline-size: 760px;
      margin-inline: auto;
      padding: var(--e-4);
      display: grid;
      gap: var(--e-3);
    }
  `,
})
export class MentionsLegalesPage {
  protected readonly blocs = ['editeur', 'hebergement', 'donnees', 'cartes'] as const;
}
