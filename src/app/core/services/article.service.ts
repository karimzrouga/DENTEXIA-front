import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { Article } from '../models/Article';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  private apiUrl = `${GlobalComponent.API_URL}articles`;

  constructor(private http: HttpClient) { }

  getArticlesHome(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl + "/home");
  }


  getArticleById(id: string): Observable<Article> {
    return this.http.get<Article>(`${this.apiUrl}/${id}`);
  }

  addArticle(Article: any): Observable<Article> {
    return this.http.post<Article>(this.apiUrl, Article);
  }


  updateArticle(id: string, Article: any): Observable<Article> {
    return this.http.put<Article>(`${this.apiUrl}/${id}`, Article);
  }
  update_SingleMedia(id: string, Article: any): Observable<Article> {
    return this.http.put<Article>(`${this.apiUrl}/single/${id}`, Article);
  }
  deleteArticle(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  deleteImage(imageId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/img/${imageId}`);
  }

}
