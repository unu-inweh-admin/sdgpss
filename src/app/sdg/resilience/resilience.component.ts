import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resilience',
  templateUrl: './resilience.component.html',
  styleUrls: ['./resilience.component.css']
})
export class ResilienceComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  quesBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-quest')
}
dataBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-data')
}
reportBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-report')
}        
homeBtnClick(){
    this.router.navigateByUrl('/sdg/sdg-home')
}
}
