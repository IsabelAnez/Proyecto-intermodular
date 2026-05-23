import { AnimalApi } from '../api-types/animal.api';
import { Animal } from '../../models/animal.model';
import { EventApi } from '../api-types/event.api';
import { Event } from '../../models/event.model';
import { AppointmentApi } from '../api-types/appointment.api';
import { Appointment } from '../../models/appointment.model';
import { AdoptionRequestApi } from '../api-types/adoption-request.api';
import { AdoptionRequest } from '../../models/adoption-request.model';
import { VolunteerApplicationApi } from '../api-types/volunteer-application.api';
import { VolunteerApplication } from '../../models/volunteer.model';
import { API_BASE_URL } from '../api.config';

export class Mapper {
  private static getFullImageUrl(url: string | null): string | null {
    if (!url) return null;
    if (url.startsWith('http')) return url;

    const baseUrl = API_BASE_URL.replace('/api', '');
    return `${baseUrl}/storage/${url}`;
  }

  static toAnimal(api: AnimalApi): Animal {
    return {
      id: api.id,
      name: api.name,
      species: api.species,
      gender: api.gender,
      birthDate: api.birth_date,
      size: api.size,
      sociability: api.sociability,
      description: api.description,
      imageUrl: this.getFullImageUrl(api.image_url),
      available: api.available,
      createdAt: api.created_at
    };
  }

  static toAnimalApi(model: Partial<Animal>): Partial<AnimalApi> {
    return {
      name: model.name,
      species: model.species,
      gender: model.gender,
      birth_date: model.birthDate,
      size: model.size,
      sociability: model.sociability,
      description: model.description,
      image_url: model.imageUrl,
      available: model.available
    };
  }

  static toEvent(api: EventApi): Event {
    return {
      id: api.id,
      title: api.title,
      description: api.description,
      date: api.date,
      location: api.location,
      imageUrl: this.getFullImageUrl(api.image_url),
      createdAt: api.created_at,
      updatedAt: api.updated_at
    };
  }

  static toEventApi(model: Partial<Event>): Partial<EventApi> {
    return {
      title: model.title,
      description: model.description,
      date: model.date,
      location: model.location,
      image_url: model.imageUrl
    };
  }

  static toAppointment(api: AppointmentApi): Appointment {
    return {
      id: api.id,
      animalId: api.animal_id,
      applicantName: api.applicant_name,
      email: api.email,
      phone: api.phone,
      date: api.date,
      time: api.time,
      status: api.status,
      animal: api.animal ? this.toAnimal(api.animal) : undefined,
      createdAt: api.created_at,
      updatedAt: api.updated_at
    };
  }

  static toAdoptionRequest(api: AdoptionRequestApi): AdoptionRequest {
    return {
      id: api.id,
      animalId: api.animal_id,
      fullName: api.full_name,
      email: api.email,
      phone: api.phone,
      propertyType: api.property_type,
      gardenAccess: api.garden_access,
      otherPets: api.other_pets,
      householdMembers: api.household_members,
      additionalInfo: api.additional_info,
      status: api.status,
      animal: api.animal ? this.toAnimal(api.animal) : undefined,
      createdAt: api.created_at,
      updatedAt: api.updated_at
    };
  }

  static toVolunteerApplication(api: VolunteerApplicationApi): VolunteerApplication {
    return {
      id: api.id,
      name: api.name,
      email: api.email,
      phone: api.phone,
      interests: api.interests,
      availability: api.availability,
      motivation: api.motivation,
      createdAt: api.created_at,
      updatedAt: api.updated_at
    };
  }
}
