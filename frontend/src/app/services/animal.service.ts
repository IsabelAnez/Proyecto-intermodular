import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Animal } from '../models/animal.model';
import { API_BASE_URL } from '../core/api.config';
import { AnimalApi } from '../core/api-types/animal.api';
import { Mapper } from '../core/mappers/mapper';

interface ApiCollection<T> {
  data: T[];
}

interface ApiItem<T> {
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class AnimalService {
  private readonly url = `${API_BASE_URL}/animals`;

  constructor(private http: HttpClient) {}

  getAnimals(filters?: { species?: string; size?: string; age?: number }): Observable<Animal[]> {
    let params = new HttpParams();
    if (filters?.species) params = params.set('species', filters.species);
    if (filters?.size) params = params.set('size', filters.size);
    if (filters?.age != null) params = params.set('age', String(filters.age));
    return this.http.get<ApiCollection<AnimalApi>>(this.url, { params }).pipe(
      map(r => r.data.map(api => Mapper.toAnimal(api)))
    );
  }

  getAnimalById(id: number | string): Observable<Animal> {
    return this.http.get<ApiItem<AnimalApi>>(`${this.url}/${id}`).pipe(
      map(r => Mapper.toAnimal(r.data))
    );
  }

  addAnimal(animal: Omit<Animal, 'id' | 'createdAt'>): Observable<Animal> {
    const apiData = Mapper.toAnimalApi(animal);
    return this.http.post<ApiItem<AnimalApi>>(this.url, apiData).pipe(
      map(r => Mapper.toAnimal(r.data))
    );
  }

  updateAnimal(id: number, updates: Partial<Animal>): Observable<Animal> {
    const apiData = Mapper.toAnimalApi(updates);
    return this.http.put<ApiItem<AnimalApi>>(`${this.url}/${id}`, apiData).pipe(
      map(r => Mapper.toAnimal(r.data))
    );
  }

  deleteAnimal(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
