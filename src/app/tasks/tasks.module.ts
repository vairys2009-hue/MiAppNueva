import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { TasksRoutingModule } from './tasks-routing.module';
import { TasksComponent } from './tasks.component';

@NgModule({
  declarations: [
    TasksComponent
  ],
  imports: [
    NativeScriptCommonModule,
    TasksRoutingModule
  ],
  schemas: [
    NO_ERRORS_SCHEMA
  ]
})
export class TasksModule {}