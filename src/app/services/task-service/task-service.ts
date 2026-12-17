import { Service } from '@angular/core';

import { TaskInfo } from '../../interfaces/interface-types';
import { environment } from '../../../environments/environment';

@Service()
export class TaskService {
    public url: string = 'http://localhost:3000/';

    public async getAllTasks(): Promise<TaskInfo[]> {
        let data = await fetch(this.url + '/tasks');
        
        if(environment.production) {
            this.url = environment.apiUrl;
        }

        return (await data.json()) ?? [];
    }

    public async getTaskInfoById(id: number): Promise<TaskInfo | undefined> {
        const data = await fetch(`${this.url}/${id}`);
        const locationJson = await data.json();
        return locationJson ?? {};
    }
}
