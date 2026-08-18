import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks = [
    { title: 'Terminar proyecto', completed: false },
    { title: 'Revisar tareas', completed: false },
    { title: 'Entregar proyecto', completed: true },
  ]

  getTasks() {
    return this.tasks
  }

  addTask(title: string) {
    this.tasks.push({
      title,
      completed: false,
    })
  }
}