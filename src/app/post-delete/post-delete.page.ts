import { Component, OnInit, inject } from '@angular/core';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PostService } from '../services/post-service';

@Component({
  selector: 'app-post-delete',
  templateUrl: './post-delete.page.html',
  styleUrls: ['./post-delete.page.scss'],
  standalone: true,
  imports: [
    RouterLink,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
  ],
})
export class PostDeletePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly postService = inject(PostService);

  postId = 0;
  readonly post = this.postService.selectedPost;
  readonly isLoading = this.postService.isLoading;

  async ngOnInit(): Promise<void> {
    this.postId = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isNaN(this.postId)) {
      await this.postService.loadPostById(this.postId);
    }
  }

  async confirmDelete(): Promise<void> {
    if (Number.isNaN(this.postId)) {
      return;
    }

    await this.postService.deletePostById(this.postId);
    await this.router.navigateByUrl('/posts');
  }
}
