import { Component, OnInit, inject } from '@angular/core';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
  IonSpinner,
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { PostService } from '../services/post-service';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.page.html',
  styleUrls: ['./posts.page.scss'],
  standalone: true,
  imports: [
    RouterLink,
    IonButton,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonTitle,
    IonToolbar,
    IonSpinner,
  ],
})

export class PostsPage implements OnInit {
  private readonly postService = inject(PostService);

  readonly posts = this.postService.posts;
  readonly isLoading = this.postService.isLoading;
  readonly error = this.postService.error;

  ngOnInit(): void {
    this.postService.loadPosts();
  }
}
