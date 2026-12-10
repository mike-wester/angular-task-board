import { Service } from '@angular/core';

import { TaskInfo } from '../../interfaces/interface-types';

@Service()
export class TaskService {
    public url: string = 'http://localhost:3000/tasks';

    public async getAllTasks(): Promise<TaskInfo[]> {
        const data = await fetch(this.url);
        console.log('data', data);
        return (await data.json()) ?? [];
    }

    public async getTaskInfoById(id: number): Promise<TaskInfo | undefined> {
        const data = await fetch(`${this.url}/${id}`);
        const locationJson = await data.json();
        return locationJson ?? {};
    }
}
