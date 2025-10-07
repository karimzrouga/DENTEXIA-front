import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { Article } from '../models/Article';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  private apiUrl = `${GlobalComponent.API_URL}`;

  constructor(private http: HttpClient) { }
  getArticlesDesgin(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl + "public/desgin");
  }
  getArticlesHome(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl + "public/home");
  }
  getArticlesService(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl + "public/service");
  }


  getArticleById(id: string): Observable<Article> {
    return this.http.get<Article>(`${this.apiUrl}public/${id}`);
  }

  addArticle(Article: any): Observable<Article> {
    return this.http.post<Article>(this.apiUrl + "articles", Article);
  }


  updateArticle(id: string, Article: any): Observable<Article> {
    return this.http.put<Article>(`${this.apiUrl}articles/${id}`, Article);
  }
  update_SingleMedia(id: string, Article: any): Observable<Article> {
    return this.http.put<Article>(`${this.apiUrl}articles/single/${id}`, Article);
  }
  deleteArticle(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}articles/${id}`);
  }

  deleteImage(filename: string, id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}articles/${id}/img/${filename}`);
  }

}
