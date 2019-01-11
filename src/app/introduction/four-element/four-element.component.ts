import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-four-element',
  templateUrl: './four-element.component.html',
  styleUrls: ['./four-element.component.css']
})
export class FourElementComponent implements OnInit {

  hide_resources_text = false;
  hide_enterdata_text = true;
  hide_seedata_text = true;
  hide_reporting_text = true;

  constructor() { }

  ngOnInit() {
  }

  hide_all() {
    this.hide_resources_text = true;
    this.hide_enterdata_text = true;
    this.hide_seedata_text = true;
    this.hide_reporting_text = true;
  }

  show_resources_text() {
    this.hide_all();
    this.hide_resources_text = false;
  }

  show_enterdata_text() {
    this.hide_all();
    this.hide_enterdata_text = false;
  }

  show_seedata_text() {
    this.hide_all();
    this.hide_seedata_text = false;
  }

  show_reporting_text() {
    this.hide_all();
    this.hide_reporting_text = false;
  }
}
