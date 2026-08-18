import { Component } from '@angular/core'
import { isAndroid } from '@nativescript/core'
import { TaskService } from '~/app/services/task.service'

@Component({
  selector: 'ns-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css'],
})
export class TasksComponent {
  tasks = this.taskService.getTasks()

  platformMessage = 'Aplicación multiplataforma'

  constructor(private taskService: TaskService) {
    if (isAndroid) {
      this.platformMessage = 'Ejecutando en Android'
    }
  }
}