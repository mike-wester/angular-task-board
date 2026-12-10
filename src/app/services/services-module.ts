import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskService } from './task-service/task-service';

@NgModule({
    declarations: [],
    imports: [CommonModule],
    providers: [TaskService]
})
export class ServicesModule {}
export { TaskService };

