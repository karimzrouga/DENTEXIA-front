import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';


@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private apiUrl = `${GlobalComponent.API_URL}users`;

  constructor(private http: HttpClient) { }

  getClients(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  updateEtat(id: number, actif: boolean): Observable<string> {
    return this.http.put(`${this.apiUrl}/${id}/etat?actif=${actif}`, null, { responseType: 'text' });
  }
  getClientById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }


  addClient(Client: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, Client);
  }

  updateClient(id: string, Client: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, Client);
  }

  deleteClient(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
