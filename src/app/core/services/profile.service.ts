import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/auth.models';
import { GlobalComponent } from 'src/app/global-component';


@Injectable({ providedIn: 'root' })
export class UserProfileService {
  private apiUrl = `${GlobalComponent.API_URL}users`;


  constructor(private http: HttpClient) { }

  /**
   * Récupérer le profil de l'utilisateur connecté
   */
  getProfile(id: any): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/` + id);
  }

  /**
   * Mettre à jour le profil utilisateur
   * @param user Partial<User> -> on peut mettre à jour seulement certains champs
   */
  updateProfile(user: User, id: any): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/profile/` + id, user);
  }


  updatePassword(oldPassword: any, newPassword: any, id: number | undefined) {
    const body = {
      opassword: oldPassword,
      password: newPassword
    };
    return this.http.put<User>(`${this.apiUrl}/pass/${id}`, body);
  }

}
