import { Injectable, signal } from '@angular/core';
import { Post, Comment } from '../models';

@Injectable({
  providedIn: 'root',
})

export class PostService {

  // states
  private readonly postsState = signal<Post[]>([]);
  private readonly selectedPostState = signal<Post | null>(null);
  private readonly commentsState = signal<Comment[]>([]);

  public readonly posts = this.postsState.asReadonly();
  public readonly selectedPost = this.selectedPostState.asReadonly();
  public readonly comments = this.commentsState.asReadonly();
  public isLoading = signal<boolean>(false);
  public error = signal<string | null>(null);

  // Mock Data
  private postsData: Post[] = [
  {
    "userId": 1,
    "id": 1,
    "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  },
  {
    "userId": 1,
    "id": 2,
    "title": "qui est esse",
    "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
  },
];

  private commentsData: Comment[] = [
  {
    "postId": 1,
    "id": 1,
    "name": "id labore ex et quam laborum",
    "email": "Eliseo@gardner.biz",
    "body": "laudantium enim quasi est quidem magnam voluptate ipsam eos\ntempora quo necessitatibus\ndolor quam autem quasi\nreiciendis et nam sapiente accusantium"
  },
  {
    "postId": 1,
    "id": 2,
    "name": "quo vero reiciendis velit similique earum",
    "email": "Jayne_Kuhic@sydney.com",
    "body": "est natus enim nihil est dolore omnis voluptatem numquam\net omnis occaecati quod ullam at\nvoluptatem error expedita pariatur\nnihil sint nostrum voluptatem reiciendis et"
  },
  {
    "postId": 1,
    "id": 3,
    "name": "odio adipisci rerum aut animi",
    "email": "Nikita@garfield.biz",
    "body": "quia molestiae reprehenderit quasi aspernatur\naut expedita occaecati aliquam eveniet laudantium\nomnis quibusdam delectus saepe quia accusamus maiores nam est\ncum et ducimus et vero voluptates excepturi deleniti ratione"
  },
  {
    "postId": 1,
    "id": 4,
    "name": "alias odio sit",
    "email": "Lew@alysha.tv",
    "body": "non et atque\noccaecati deserunt quas accusantium unde odit nobis qui voluptatem\nquia voluptas consequuntur itaque dolor\net qui rerum deleniti ut occaecati"
  },
  {
    "postId": 1,
    "id": 5,
    "name": "vero eaque aliquid doloribus et culpa",
    "email": "Hayden@althea.biz",
    "body": "harum non quasi et ratione\ntempore iure ex voluptates in ratione\nharum architecto fugit inventore cupiditate\nvoluptates magni quo et"
  },
  {
    "postId": 2,
    "id": 6,
    "name": "et fugit eligendi deleniti quidem qui sint nihil autem",
    "email": "Presley.Mueller@myrl.com",
    "body": "doloribus at sed quis culpa deserunt consectetur qui praesentium\naccusamus fugiat dicta\nvoluptatem rerum ut voluptate autem\nvoluptatem repellendus aspernatur dolorem in"
  },
  {
    "postId": 2,
    "id": 7,
    "name": "repellat consequatur praesentium vel minus molestias voluptatum",
    "email": "Dallas@ole.me",
    "body": "maiores sed dolores similique labore et inventore et\nquasi temporibus esse sunt id et\neos voluptatem aliquam\naliquid ratione corporis molestiae mollitia quia et magnam dolor"
  },
  {
    "postId": 2,
    "id": 8,
    "name": "et omnis dolorem",
    "email": "Mallory_Kunze@marie.org",
    "body": "ut voluptatem corrupti velit\nad voluptatem maiores\net nisi velit vero accusamus maiores\nvoluptates quia aliquid ullam eaque"
  },
  {
    "postId": 2,
    "id": 9,
    "name": "provident id voluptas",
    "email": "Meghan_Littel@rene.us",
    "body": "sapiente assumenda molestiae atque\nadipisci laborum distinctio aperiam et ab ut omnis\net occaecati aspernatur odit sit rem expedita\nquas enim ipsam minus"
  }
]

  constructor() {}

  async loadPosts() {
    this.isLoading.set(true);
    this.error.set(null);
    this.selectedPostState.set(null);
    this.commentsState.set([]);
    try {
      const data = await this.simulateNetwork(this.postsData);
      this.postsState.set(data);
    } catch (err) {
      this.error.set('Failed to load posts');
    } finally {
      this.isLoading.set(false);
    }  
  }
  
  // load posts by post id
  async loadPostById(id: number) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const foundPost = this.postsData.find(post => post.id === id);
      if (!foundPost) {
        this.selectedPostState.set(null);
        this.error.set('Post not found');
        return;
      }
      const data: Post = await this.simulateNetwork(foundPost);
      this.selectedPostState.set(data);
    } catch (err) {
      this.error.set('Failed to load post');
    } finally {
      this.isLoading.set(false);
    }
  }

  // load comments by post id
  async loadCommentsByPostId(postId: number) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const foundComments = this.commentsData.filter(comment => comment.postId === postId);
      if (foundComments.length === 0) {
        this.commentsState.set([]);
        this.error.set('No comments found for this post');
        return;
      }
      const data: Comment[] = await this.simulateNetwork(foundComments);
      this.commentsState.set(data);
    } catch (err) {
      this.error.set('Failed to load comments');
    } finally {
      this.isLoading.set(false);
    }
  }


  // async addPost(post: Omit<Post, 'id'>) {
  //   this.isLoading.set(true);
  //   try {
  //     const newPost: Post = { ...post, id: Date.now() };
  //     const data = await this.simulateNetwork(newPost);
  //     this.posts.update(posts => [...posts, data]);
  //   } catch (err) {
  //     this.error.set('Failed to add post');
  //   } finally {
  //     this.isLoading.set(false);
  //   }
  // }

  private simulateNetwork<T>(data: T): Promise<T> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data), 1000);
    });
  }

}

