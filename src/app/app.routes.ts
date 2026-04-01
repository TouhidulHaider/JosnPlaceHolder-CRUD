import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'posts',
    loadComponent: () => import('./posts/posts.page').then((m) => m.PostsPage),
  },
  {
    path: 'posts/:id',
    loadComponent: () => import('./post-details/post-details.page').then((m) => m.PostDetailsPage),
  },
  {
    path: 'posts/:id/comments',
    loadComponent: () => import('./post-comments/post-comments.page').then((m) => m.PostCommentsPage),
  },
  {
    path: '',
    redirectTo: 'posts',
    pathMatch: 'full',
  },
];
