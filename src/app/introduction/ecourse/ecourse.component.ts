import { Component, OnInit } from '@angular/core';
import * as $ from 'jquery';

@Component({
  selector: 'app-ecourse',
  templateUrl: './ecourse.component.html',
  styleUrls: ['./ecourse.component.css']
})
export class EcourseComponent implements OnInit {

  constructor() { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".intro-ecourse").addClass("header_active")
  }

}
