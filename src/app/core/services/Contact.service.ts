import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactRequest } from '../models/ContactRequest';
import { GlobalComponent } from 'src/app/global-component';



@Injectable({
    providedIn: 'root'
})
export class ContactService {

    private apiUrl = `${GlobalComponent.API_URL}contact`;

    constructor(private http: HttpClient) { }


    sendContactMessage(request: ContactRequest): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
        return this.http.post(this.apiUrl, request, { headers });
    }
}
