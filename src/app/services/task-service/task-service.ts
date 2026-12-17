import { Service } from '@angular/core';

import { TaskInfo } from '../../interfaces/interface-types';
import { environment } from '../../../environments/environment';

@Service()
export class TaskService {
    public url: string = environment.apiUrl;

    public async getAllTasks(): Promise<TaskInfo[]> {
        const data = await fetch(`${this.url}/tasks`);
        return (await data.json()) ?? [];
    }

    public async getTaskInfoById(id: number): Promise<TaskInfo | undefined> {
        const data = await fetch(`${this.url}/tasks/${id}`);
        const locationJson = await data.json();
        return locationJson ?? {};
    }
}
