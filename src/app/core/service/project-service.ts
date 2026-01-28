import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { ProjectRequest, ProjectResponse } from '../../shared/models/project-model';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/projects';

  private _projects = signal<ProjectResponse[]>([]);
  projects$ = this._projects.asReadonly();


  getProjects() {
    return this.http.get<ProjectResponse[]>(this.apiUrl).pipe(
      tap({
        next: (projects: ProjectResponse[]) => {
          this._projects.set(projects);
        },
        error: (err) => {
          //create a component to show error messages
        }
      })
    );

  }

  addProject(project: ProjectRequest) {
    return this.http.post<ProjectResponse>(this.apiUrl, project).pipe(
      tap({
        next: (newProject) => {
          this._projects.update((projects) => [...projects, newProject]);
        },
        error: (err) => {
          //create a component to show error messages
        }
      })
    );
  }
}
