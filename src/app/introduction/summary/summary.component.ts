import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as $ from 'jquery';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.css']
})
export class SummaryComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".intro-summary").addClass("header_active")
  }

  nextBtnClick(){
    this.router.navigateByUrl('/introduction/four-element/resource')
  }
  backButtonClick(){
  	this.router.navigateByUrl('/introduction/overview')
  }
}
