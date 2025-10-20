import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { HttpClient } from '@angular/common/http';
import { Type } from '../models/Type.models';

@Injectable({
  providedIn: 'root'
})
export class TypeCommandeService {

  private apiUrl = `${GlobalComponent.API_URL}type-commandes`;

  constructor(private http: HttpClient) { }

  getTypes(): Observable<Type[]> {
    return this.http.get<Type[]>(this.apiUrl);
  }


  getTypeById(id: string): Observable<Type> {
    return this.http.get<Type>(`${this.apiUrl}/${id}`);
  }

  addType(Type: any): Observable<Type> {
    return this.http.post<Type>(this.apiUrl, Type);
  }


  updateType(id: string, Type: any): Observable<Type> {
    return this.http.put<Type>(`${this.apiUrl}/${id}`, Type);
  }

  deleteType(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }



}
