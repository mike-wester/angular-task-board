import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ComponentsModule } from "./components/components-module";
import { CoreModule } from "./core/core-module";
import { ServicesModule } from "./services/services-module";

@NgModule({
    declarations: [],
    imports: [CommonModule, ComponentsModule, CoreModule, ServicesModule],
    exports: [ComponentsModule, CoreModule, ServicesModule],
})
export class AppModule {}
