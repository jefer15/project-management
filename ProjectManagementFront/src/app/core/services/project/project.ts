import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { CreateProjectRequest, ProjectDto } from '../../models/project/project.models';

@Injectable({ providedIn: 'root' })
export class Project {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.uri}/projects`;

  getProjects() {
    return this.http.get<ProjectDto[]>(this.apiUrl);
  }

  createProject(req: CreateProjectRequest) {
    return this.http.post<ProjectDto>(this.apiUrl, req);
  }
}
