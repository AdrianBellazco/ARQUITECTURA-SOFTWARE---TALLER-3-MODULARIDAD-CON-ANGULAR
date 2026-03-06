import { Component, OnInit } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { User } from '../../../users/interfaces/users.interface';

@Component({
  selector: 'app-list-teachers',
  templateUrl: './list-teachers.component.html',
  standalone: false,
})
export class ListTeachersComponent implements OnInit {

  teachers: User[] = [];

  constructor(private teachersService: TeachersService) {}

  ngOnInit(): void {
    this.teachersService.getAllTeachers().subscribe(data => {
      this.teachers = data;
    });
  }

}