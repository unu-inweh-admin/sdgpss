import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.css']
})
export class SummaryComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  nextBtnClick(){
    this.router.navigateByUrl('/introduction/four-element/resource')
  }
  backButtonClick(){
  	this.router.navigateByUrl('/introduction/overview')
  }
}
