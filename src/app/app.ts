import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { AppModule } from "./app-module";

@Component({
  imports: [RouterOutlet, AppModule],
  selector: "tb-root",
  styleUrl: "./app.less",
  templateUrl: "./app.html",
})
export class App {
  protected readonly title = signal("angular-task-board");
}
