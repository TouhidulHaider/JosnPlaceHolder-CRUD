import { Injectable, signal } from '@angular/core';
import { Post, Comment } from '../models';

@Injectable({
  providedIn: 'root',
})

export class PostService {

  // Mock Data
  private postsData: Post[] = [
  {
    "userId": 1,
    "id": 1,
    "title": "This is my first post",
    "body": "there are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable\nif you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text\nall the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet\nit uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable\nmany desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy\nvarious versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like)"
  },
  {
    "userId": 1,
    "id": 2,
    "title": "This is my second post",
    "body": "English versions of Lorem Ipsum\nLorem Ipsum comes from sections 1.10.32 and 1.10.33 of \"de Finibus Bonorum et Malorum\" (The Extremes of Good and Evil) by Cicero, written in 45 BC\nThis book is a treatise on the theory of ethics, very popular during the Renaissance\nThe first line of Lorem Ipsum, \"Lorem ipsum dolor sit amet..\", comes from a line in section 1.10.32"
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


// states
  private readonly postsState = signal<Post[]>([]);
  private readonly selectedPostState = signal<Post | null>(null);
  private readonly commentsState = signal<Comment[]>([]);

  public readonly posts = this.postsState.asReadonly();
  public readonly selectedPost = this.selectedPostState.asReadonly();
  public readonly comments = this.commentsState.asReadonly();
  public isLoading = signal<boolean>(false);
  public error = signal<string | null>(null);
  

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

  // update post by id
  async updatePostById(id: number, updatedPost: Omit<Post, 'id'>) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const postIndex = this.postsData.findIndex(post => post.id === id);
      if (postIndex === -1) {
        this.error.set('Post not found');
        return;
      }
      this.postsData[postIndex] = { ...this.postsData[postIndex], ...updatedPost };
      const data: Post = await this.simulateNetwork(this.postsData[postIndex]);
      this.selectedPostState.set(data);
      this.postsState.set([...this.postsData]);
    } catch (err) {
      this.error.set('Failed to update post');
    } finally {
      this.isLoading.set(false);
    }
  }

  // delete post by id
  async deletePostById(id: number) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const postIndex = this.postsData.findIndex(post => post.id === id);
      if (postIndex === -1) {
        this.error.set('Post not found');
        return;
      }
      this.postsData.splice(postIndex, 1);
      this.selectedPostState.set(null);
      this.commentsState.set([]);
      this.postsState.set([...this.postsData]);
    } catch (err) {
      this.error.set('Failed to delete post');
    } finally {
      this.isLoading.set(false);
    }
  }


  async createPost(post: Omit<Post, 'id'>) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const newPost: Post = { ...post, id: Date.now() };
      const data = await this.simulateNetwork(newPost);
      this.postsData = [...this.postsData, data];
      this.postsState.set([...this.postsData]);
      this.selectedPostState.set(data);
    } catch (err) {
      this.error.set('Failed to add post');
    } finally {
      this.isLoading.set(false);
    }
  }

  private simulateNetwork<T>(data: T): Promise<T> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data), 1000);
    });
  }

}

