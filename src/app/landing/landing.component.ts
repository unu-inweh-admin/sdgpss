import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit {

  public url: string = "https://www.youtube.com/embed/zoHYo4QBztg";
  
  constructor(private router: Router) { }

  ngOnInit() {
    if (window.location.href.indexOf("/fr/") > -1)
      this.url="https://www.youtube.com/embed/9SHx3abT8ro";
    else if (window.location.href.indexOf("/es/") > -1)
      this.url="https://www.youtube.com/embed/zoHYo4QBztg";
    else
      this.url="https://www.youtube.com/embed/zoHYo4QBztg";
  }

  registerClick(){
    this.router.navigateByUrl('/register')
  }
  loginClick(){
  this.router.navigateByUrl('/login')
  }

}
