import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TeachersRoutingModule } from './teachers-routing-module';
import { TeachersComponent } from './teachers.component';
import { ListTeachersComponent } from './pages/list-teachers/list-teachers.component';
import { TableTeachersComponent } from './components/table-teachers/table-teachers.component';

@NgModule({
  declarations: [
    TeachersComponent,
    ListTeachersComponent,
    TableTeachersComponent
  ],
  imports: [
    CommonModule,
    TeachersRoutingModule
  ]
})
export class TeachersModule {}