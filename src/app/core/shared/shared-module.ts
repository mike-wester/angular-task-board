import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { Body } from "./body/body";
import { Footer } from "./footer/footer";
import { Header } from "./header/header";

@NgModule({
  declarations: [],
  imports: [Body, 
    Footer, 
    Header,
    CommonModule],
    exports: [Body,
    Footer,
    Header,],
})
export class SharedModule {

}
