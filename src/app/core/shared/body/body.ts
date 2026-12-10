import { Component } from "@angular/core";

import { ComponentsModule } from "../../../components/components-module";

@Component({
  imports: [ComponentsModule],
  selector: "tb-body",
  styleUrl: "./body.less",
  templateUrl: "./body.html",
})
export class Body {}
