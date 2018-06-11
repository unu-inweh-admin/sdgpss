import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {  MatButtonModule } from '@angular/material';
import {MatRadioModule} from '@angular/material/radio';
import {MatSliderModule} from '@angular/material/slider';

@NgModule({
  imports: [MatButtonModule, MatRadioModule, MatSliderModule],
  exports: [MatButtonModule, MatRadioModule, MatSliderModule]
})
export class MaterialAppModule { }