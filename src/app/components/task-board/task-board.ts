import { ChangeDetectorRef, Component, inject } from "@angular/core";

import { ComponentsModule } from '../components-module';
import { TaskService } from '../../services/services-module';
import { TaskInfo } from '../../interfaces/interface-types';

@Component({
  imports: [ComponentsModule],
  selector: "tb-task-board",
  styleUrl: "./task-board.less",
  templateUrl: "./task-board.html",
})
export class TaskBoard {

    private readonly changeDetectorRef = inject(ChangeDetectorRef);
    public taskList: TaskInfo[] = [];
    public taskService: TaskService = inject(TaskService);
    public filteredTaskList: TaskInfo[] = [];

    constructor() {
        this.taskService.getAllTasks().then((taskList: TaskInfo[]) => {
            this.taskList = taskList;
            this.filteredTaskList = taskList;
            this.changeDetectorRef.markForCheck();
        });
    }

    filterResults(searchText: string) {
        if (!searchText) {
            this.taskList = this.taskList;
            return;
        }

        this.filteredTaskList = this.taskList.filter((taskList) =>
            taskList?.title.toLowerCase().includes(searchText.toLowerCase()),
        );
    }
}