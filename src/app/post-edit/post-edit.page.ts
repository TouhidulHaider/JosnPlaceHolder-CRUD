import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../services/post-service';

@Component({
  selector: 'app-post-edit',
  templateUrl: './post-edit.page.html',
  styleUrls: ['./post-edit.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonTextarea,
    IonTitle,
    IonToolbar,
  ],
})
export class PostEditPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly postService = inject(PostService);

  postId = 0;
  readonly isLoading = this.postService.isLoading;

  readonly form = this.fb.nonNullable.group({
    userId: [1, [Validators.required, Validators.min(1)]],
    title: ['', [Validators.required, Validators.minLength(3)]],
    body: ['', [Validators.required, Validators.minLength(5)]],
  });

  async ngOnInit(): Promise<void> {
    this.postId = Number(this.route.snapshot.paramMap.get('id'));
    if (Number.isNaN(this.postId)) {
      return;
    }

    await this.postService.loadPostById(this.postId);
    const post = this.postService.selectedPost();
    if (post) {
      this.form.patchValue({
        userId: post.userId,
        title: post.title,
        body: post.body,
      });
    }
  }

  async submit(): Promise<void> {
    if (this.form.invalid || Number.isNaN(this.postId)) {
      this.form.markAllAsTouched();
      return;
    }

    await this.postService.updatePostById(this.postId, this.form.getRawValue());
    await this.router.navigateByUrl(`/posts/${this.postId}`);
  }
}
