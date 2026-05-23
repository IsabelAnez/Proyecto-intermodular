import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Event } from '../models/event.model';
import { API_BASE_URL } from '../core/api.config';
import { EventApi } from '../core/api-types/event.api';
import { Mapper } from '../core/mappers/mapper';

interface ApiCollection<T> { data: T[]; }
interface ApiItem<T> { data: T; }

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private readonly url = `${API_BASE_URL}/events`;

  constructor(private http: HttpClient) {}

  getEvents(): Observable<Event[]> {
    return this.http.get<ApiCollection<EventApi>>(this.url).pipe(
      map(r => r.data.map(api => Mapper.toEvent(api)))
    );
  }

  getEventById(id: number): Observable<Event> {
    return this.http.get<ApiItem<EventApi>>(`${this.url}/${id}`).pipe(
      map(r => Mapper.toEvent(r.data))
    );
  }

  createEvent(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>): Observable<Event> {
    const apiData = Mapper.toEventApi(event);
    return this.http.post<ApiItem<EventApi>>(this.url, apiData).pipe(
      map(r => Mapper.toEvent(r.data))
    );
  }

  updateEvent(id: number, updates: Partial<Event>): Observable<Event> {
    const apiData = Mapper.toEventApi(updates);
    return this.http.put<ApiItem<EventApi>>(`${this.url}/${id}`, apiData).pipe(
      map(r => Mapper.toEvent(r.data))
    );
  }

  deleteEvent(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
