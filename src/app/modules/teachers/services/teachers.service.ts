import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { User } from '../../users/interfaces/users.interface';
import { TEACHERS } from '../../../core/config/teachers.config';

@Injectable({
  providedIn: 'root'
})
export class TeachersService {

  /**
   * Retorna todos los profesores del sistema
   */
  getAllTeachers(): Observable<User[]> {
    return of(TEACHERS);
  }

}