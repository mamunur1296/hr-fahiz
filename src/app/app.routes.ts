import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'portfolio',
    loadComponent: () =>
      import('./pages/portfolio/page-portfolio/page-portfolio')
        .then(m => m.PagePortfolioComponent),
  },

  // Wildcard route – unknown paths redirect to Portfolio
  {
    path: '**',
    redirectTo: 'portfolio',
  },
];
