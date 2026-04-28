import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PropertyModel } from '../models/propriedades';

@Injectable({
  providedIn: 'root',
})
export class Property {

  private http = inject(HttpClient);
  private apiUrl = "https://api-senai-angular.vercel.app/api";
  private publicUrl = "/properties";
  private adminUrl = "/admin/properties"

  getAll(): Observable<any> {

    return this.http.get(this.apiUrl + this.publicUrl);
  }

  getByid(id: number): Observable<PropertyModel> {
    return this.http
    .get<PropertyModel>(this.apiUrl + this.publicUrl + '/' + id)
  }

  create(data:PropertyModel): Observable<PropertyModel> {
    return this.http.post<PropertyModel>(this.apiUrl + this.adminUrl, data)
  }

  update(id: number, data: PropertyModel){
    return this.http
    .put<PropertyModel>(this.apiUrl + this.adminUrl + '/' + id, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.apiUrl + this.adminUrl + '/' +id)
  }
  
}
