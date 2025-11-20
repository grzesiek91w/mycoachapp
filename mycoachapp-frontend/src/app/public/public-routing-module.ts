import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'achievements',
    loadComponent: () =>
      import('./pages/achievements/achievements.component').then(m => m.AchievementsComponent)
  },
  {
    path: 'transformations',
    loadComponent: () =>
      import('./pages/transformations/transformations.component').then(m => m.TransformationsComponent)
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./pages/gallery/gallery.component').then(m => m.GalleryComponent)
  },
  {
    path: 'about-me',
    loadComponent: () =>
      import('./pages/about-me/about-me.component').then(m => m.AboutMeComponent)
  },
  {
    path: 'book-training',
    loadComponent: () =>
      import('./pages/book-training/book-training.component').then(m => m.BookTrainingComponent)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then(m => m.ContactComponent)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }
