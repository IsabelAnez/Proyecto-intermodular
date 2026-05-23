import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { VolunteerApplication } from '../models/volunteer.model';
import { API_BASE_URL } from '../core/api.config';
import { VolunteerApplicationApi } from '../core/api-types/volunteer-application.api';
import { Mapper } from '../core/mappers/mapper';

interface ApiCollection<T> { data: T[]; }
interface ApiItem<T> { data: T; }

@Injectable({
  providedIn: 'root'
})
export class VolunteerApplicationService {
  private readonly url = `${API_BASE_URL}/volunteer-applications`;

  constructor(private http: HttpClient) {}

  /** Public: submit a volunteer application */
  submit(application: Omit<VolunteerApplication, 'id' | 'createdAt' | 'updatedAt'>): Observable<VolunteerApplication> {
    // interests and availability are already in correct format for this model
    return this.http.post<ApiItem<VolunteerApplicationApi>>(this.url, application).pipe(
      map(r => Mapper.toVolunteerApplication(r.data))
    );
  }

  /** Admin: get all volunteer applications */
  getAll(): Observable<VolunteerApplication[]> {
    return this.http.get<ApiCollection<VolunteerApplicationApi>>(this.url).pipe(
      map(r => r.data.map(api => Mapper.toVolunteerApplication(api)))
    );
  }

  /** Admin: delete a volunteer application */
  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
