import { Routes } from '@angular/router';

export const portfolioRoutes: Routes = [
  // Main portfolio page (List view with modal)
  {
    path: '',
    loadComponent: () =>
      import('./page-portfolio/page-portfolio')
        .then(m => m.PagePortfolioComponent)
  },
  
];