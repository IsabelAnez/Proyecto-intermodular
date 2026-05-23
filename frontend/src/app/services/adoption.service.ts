import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AdoptionRequest } from '../models/adoption-request.model';
import { API_BASE_URL } from '../core/api.config';
import { AdoptionRequestApi } from '../core/api-types/adoption-request.api';
import { Mapper } from '../core/mappers/mapper';

interface ApiCollection<T> { data: T[]; }
interface ApiItem<T> { data: T; }

@Injectable({
  providedIn: 'root'
})
export class AdoptionService {
  private readonly url = `${API_BASE_URL}/adoption-requests`;

  constructor(private http: HttpClient) { }

  submitRequest(request: Omit<AdoptionRequest, 'id' | 'status' | 'animal' | 'createdAt' | 'updatedAt'>): Observable<AdoptionRequest> {
    const apiData = {
      animal_id: request.animalId,
      full_name: request.fullName,
      email: request.email,
      phone: request.phone,
      property_type: request.propertyType,
      garden_access: request.gardenAccess,
      other_pets: request.otherPets,
      household_members: request.householdMembers,
      additional_info: request.additionalInfo
    };
    return this.http.post<ApiItem<AdoptionRequestApi>>(this.url, apiData).pipe(
      map(r => Mapper.toAdoptionRequest(r.data))
    );
  }

  getRequests(): Observable<AdoptionRequest[]> {
    return this.http.get<ApiCollection<AdoptionRequestApi>>(this.url).pipe(
      map(r => r.data.map(api => Mapper.toAdoptionRequest(api)))
    );
  }

  updateStatus(id: number | string, status: 'approved' | 'rejected' | 'pending'): Observable<AdoptionRequest> {
    return this.http.patch<ApiItem<AdoptionRequestApi>>(`${this.url}/${id}`, { status }).pipe(
      map(r => Mapper.toAdoptionRequest(r.data))
    );
  }

  deleteRequest(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
