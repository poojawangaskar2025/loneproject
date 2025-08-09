import { NgModule } from '@angular/core';
import { BrowserModule, makeStateKey } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { LoanFormComponent } from './component/loan-form/loan-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatStepperModule } from "@angular/material/stepper";
import { MaterialModule } from "src/app/shared/material/material.module";

@NgModule({
  declarations: [
    AppComponent,
    LoanFormComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatStepperModule,
    MaterialModule,
    MatStepperModule,

],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
