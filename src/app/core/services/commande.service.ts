import { Commande } from 'src/app/core/models/commande.models';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';


@Injectable({
  providedIn: 'root'
})
export class CommandeService {



  private apiUrl = `${GlobalComponent.API_URL}commandes`;

  constructor(private http: HttpClient) { }
  downloadFile(media: any, id: number): Observable<Blob> {
    return this.http.post(`${this.apiUrl}/download/` + id, media, { responseType: 'blob' });
  }

  getCommandes(): Observable<Commande[]> {
    return this.http.get<Commande[]>(this.apiUrl);
  }
  getCommandesByUser(id: any): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiUrl}/client/${id}`);
  }
  getCommandeById(id: string | number): Observable<Commande> {
    return this.http.get<Commande>(`${this.apiUrl}/${id}`);
  }


  addCommande(Commande: FormData): Observable<Commande> {
    return this.http.post<Commande>(this.apiUrl, Commande);
  }

  updateCommande(id: any, Commande: FormData): Observable<Commande> {
    return this.http.put<Commande>(`${this.apiUrl}/${id}`, Commande);
  }
  AdminupdateCommande(id: any, Commande: FormData): Observable<Commande> {
    return this.http.put<Commande>(`${this.apiUrl}/adm/${id}`, Commande);
  }
  deleteCommande(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  deleteFile(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/file/${id}`);
  }
  downloadFacture(id: number): Observable<Blob> {
    return this.http.get(`${GlobalComponent.API_URL}factures/${id}`, { responseType: 'blob' });
  }

}
