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
  getArticlesDesgin(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl + "/desgin");
  }
  getArticlesHome(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl + "/home");
  }
  getArticlesService(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl + "/service");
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

  deleteImage(filename: string, id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}/img/${filename}`);
  }

}
