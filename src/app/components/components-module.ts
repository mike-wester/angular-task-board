import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Task } from './task/task';
import { TaskBoard } from './task-board/task-board';
import { TaskDetails } from './task-details/task-details';

@NgModule({
    declarations: [],
    imports: [CommonModule, Task, TaskBoard, TaskDetails],
    exports: [Task, TaskBoard, TaskDetails],
})
export class ComponentsModule {}
