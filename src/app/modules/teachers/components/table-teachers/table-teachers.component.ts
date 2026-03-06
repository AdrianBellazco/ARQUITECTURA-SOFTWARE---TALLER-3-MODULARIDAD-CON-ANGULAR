import { Component, Input } from '@angular/core';
import { Teacher } from '../../interfaces/teachers.interface';

@Component({
  selector: 'app-table-teachers',
  templateUrl: './table-teachers.component.html',
  standalone: false,

})
export class TableTeachersComponent {

  @Input() teachers: Teacher[] = [];

}