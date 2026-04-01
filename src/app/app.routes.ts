import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'posts',
    loadComponent: () => import('./posts/posts.page').then((m) => m.PostsPage),
  },
  {
    path: 'posts/create',
    loadComponent: () => import('./post-create/post-create.page').then((m) => m.PostCreatePage),
  },
  {
    path: 'posts/:id',
    loadComponent: () => import('./post-details/post-details.page').then((m) => m.PostDetailsPage),
  },
  {
    path: 'posts/:id/edit',
    loadComponent: () => import('./post-edit/post-edit.page').then((m) => m.PostEditPage),
  },
  {
    path: 'posts/:id/delete',
    loadComponent: () => import('./post-delete/post-delete.page').then((m) => m.PostDeletePage),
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
