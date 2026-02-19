import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DiagnosticEvent } from '../../shared/models/diagnostic-event.model';

@Injectable({ providedIn: 'root' })
export class EventsApiService {
  private baseUrl = 'http://localhost:3000/events';

  constructor(private http: HttpClient) {}

  getEvents(filters: any) {
    let params = new HttpParams();

    Object.keys(filters).forEach(key => {
      if (filters[key] != null && filters[key] !== '') {
        params = params.set(key, filters[key]);
      }
    });

    return this.http.get<any>(this.baseUrl, { params });
  }

  getErrorsPerVehicle() {
    return this.http.get<any>(`${this.baseUrl}/aggregate/errors-per-vehicle`);
  }

  getTopCodes() {
    return this.http.get<any>(`${this.baseUrl}/aggregate/top-codes`);
  }

  getCritical() {
    return this.http.get<any>(`${this.baseUrl}/aggregate/critical`);
  }
}
