import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Appointment } from '../models/appointment.model';
import { API_BASE_URL } from '../core/api.config';
import { AppointmentApi } from '../core/api-types/appointment.api';
import { Mapper } from '../core/mappers/mapper';

interface ApiCollection<T> { data: T[]; }
interface ApiItem<T> { data: T; }

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private readonly url = `${API_BASE_URL}/appointments`;

  constructor(private http: HttpClient) { }

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<ApiCollection<AppointmentApi>>(this.url).pipe(
      map(r => r.data.map(api => Mapper.toAppointment(api)))
    );
  }

  getBookedSlots(animalId: number | string, date: string): Observable<string[]> {
    return this.http.get<{ booked: string[] }>(`${API_BASE_URL}/animals/${animalId}/booked-slots?date=${date}`).pipe(
      map(r => r.booked)
    );
  }

  requestAppointment(appointment: Omit<Appointment, 'id' | 'status' | 'animal' | 'createdAt' | 'updatedAt'>): Observable<Appointment> {
    const apiData = {
      animal_id: appointment.animalId,
      applicant_name: appointment.applicantName,
      email: appointment.email,
      phone: appointment.phone,
      date: appointment.date,
      time: appointment.time
    };
    return this.http.post<ApiItem<AppointmentApi>>(this.url, apiData).pipe(
      map(r => Mapper.toAppointment(r.data))
    );
  }

  updateAppointmentStatus(id: number | string, status: 'confirmed' | 'cancelled' | 'pending'): Observable<Appointment> {
    return this.http.patch<ApiItem<AppointmentApi>>(`${this.url}/${id}/status`, { status }).pipe(
      map(r => Mapper.toAppointment(r.data))
    );
  }

  deleteAppointment(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
