import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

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
  	this.router.navigateByUrl('/introduction')
  }
  overviewButtonClick(){
  	this.router.navigateByUrl('/overview')
  }
  summaryButtonClick(){
  	this.router.navigateByUrl('/summary')
  }
  fourElementButtonClick(){
  	this.router.navigateByUrl('/')
  }    
  homeButtonClick(){
  	this.router.navigateByUrl('/sdg/sdg-home')
  }
  logoutClick(){
    localStorage.setItem('editmode', '0');
    this.router.navigateByUrl('/login')
  }
  profileClick(){
    this.router.navigateByUrl('/profile')
  }
  feedbackClick(){
      this.router.navigateByUrl('/feedback')
  }      
}
