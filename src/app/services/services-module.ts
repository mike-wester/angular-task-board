import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskService } from './task-service/task-service';
import { TaskGraphqlService } from './task-graphql-service/task-graphql-service';

@NgModule({
    declarations: [],
    imports: [CommonModule],
    providers: [TaskService, TaskGraphqlService]
})
export class ServicesModule {}
export { TaskService, TaskGraphqlService }

