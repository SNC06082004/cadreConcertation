import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
  
})
export class Api {
  private apiUrl = 'http://localhost:3000/api'; // URL de votre backend Express

  constructor(private http: HttpClient) {}

  // // Exemple de requête GET
  // getData(): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/data`);
  // }

  // // Exemple de requête POST
  // postData(data: any): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/data`, data);
  // }
}
