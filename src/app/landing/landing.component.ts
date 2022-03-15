import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit {

  public url: string = "./assets/landing_video/landing_latest.mp4";
  constructor(private router: Router) { }

  ngOnInit() {
    if (window.location.href.indexOf("/fr/") > -1)
      this.url="https://www.youtube.com/embed/9SHx3abT8ro";
    else if (window.location.href.indexOf("/es/") > -1)
      this.url="https://www.youtube.com/embed/tm-RmTs_yiA";
    else
      this.url="./assets/landing_video/landing_latest.mp4";
  }

  registerClick(){
    this.router.navigateByUrl('/register')
  }
  loginClick(){
  this.router.navigateByUrl('/login')
  }

}
