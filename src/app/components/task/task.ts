import { Component, input } from "@angular/core";

import { TaskInfo } from '../../interfaces/interface-types';

@Component({
  imports: [],
  selector: "tb-task",
  styleUrl: "./task.less",
  templateUrl: "./task.html",
})
export class Task {    
    
    public task = input.required<TaskInfo>();

  }