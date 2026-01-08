import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { Article } from '../models/Article';
import { HttpClient } from '@angular/common/http';
import { StatData } from '../models/StatData';
import { ClientStats } from '../models/ClientStats';

@Injectable({
  providedIn: 'root'
})
export class StatestiqueService {

  private apiUrl = `${GlobalComponent.API_URL}statistiques/`;

  constructor(private http: HttpClient) { }
  globales(): Observable<StatData[]> {
    return this.http.get<StatData[]>(this.apiUrl + "globales");
  }
  getCommandesByType(): Observable<any> {
    return this.http.get<any>(this.apiUrl + "bytype");
  }
  getRevenusParAnnee() {
    return this.http.get<{ [key: string]: number }>(this.apiUrl + "revenus");
  }
 getClientStats(): Observable<ClientStats> {
    return this.http.get<ClientStats>(this.apiUrl + "clients");
  }
}
