import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { AppModule } from "./app-module";

@Component({
  imports: [RouterOutlet, AppModule, FontAwesomeModule],
  selector: "tb-root",
  styleUrl: "./app.less",
  templateUrl: "./app.html",
})
export class App {
  protected readonly title = signal("angular-task-board");
}
