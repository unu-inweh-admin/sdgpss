import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as $ from 'jquery';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(private router: Router) { }
  ngOnInit() {
  }
  introButtonClick(){
  	this.router.navigateByUrl('/introduction/intro-home')
    $(".header_active").removeClass("header_active")
    $(".intro-intro").addClass("header_active")    
  }
  overviewButtonClick(){
    $(".header_active").removeClass("header_active")
    $(".intro-overview").addClass("header_active")    
  	this.router.navigateByUrl('/introduction/overview')
  }
  summaryButtonClick(){
    $(".header_active").removeClass("header_active")
    $(".intro-summary").addClass("header_active")        
  	this.router.navigateByUrl('/introduction/summary')
  }
  fourElementButtonClick(){
    $(".header_active").removeClass("header_active")
    $(".intro-four").addClass("header_active")        
  	this.router.navigateByUrl('/introduction/four-element')
  }    
  homeButtonClick(){
    $(".header_active").removeClass("header_active")
    $(".intro-home").addClass("header_active")        
  	this.router.navigateByUrl('/sdg/sdg-home')
  }
  logoutClick(){
    localStorage.setItem('editmode', '0');
    this.router.navigateByUrl('/login')
  }
  profileClick(){
    this.router.navigateByUrl('/profile')
  }
  register1Click(){
      this.router.navigateByUrl('/register')
  }  
  feedbackClick(){
      this.router.navigateByUrl('/feedback')
  }      
}
