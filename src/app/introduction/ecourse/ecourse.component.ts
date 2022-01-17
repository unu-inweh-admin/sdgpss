import { Component, OnInit } from '@angular/core';
import * as $ from 'jquery';

@Component({
  selector: 'app-ecourse',
  templateUrl: './ecourse.component.html',
  styleUrls: ['./ecourse.component.css']
})
export class EcourseComponent implements OnInit {
   src_url : string;
  constructor() { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".intro-ecourse").addClass("header_active")
    if (window.location.href.indexOf("/fr/") > -1) {
      this.src_url="http://138.68.163.84/fr/online-course";}
  else if (window.location.href.indexOf("/es/") > -1){
    this.src_url="http://138.68.163.84/es/online-course";}
    else if (window.location.href.indexOf("/pt/") > -1){
      this.src_url="http://138.68.163.84/pt/online-course";}
      else if (window.location.href.indexOf("/ko/") > -1){
        this.src_url="http://138.68.163.84/ko/online-course";}
  else {
    this.src_url="http://138.68.163.84/en/online-course";}

  }

}
