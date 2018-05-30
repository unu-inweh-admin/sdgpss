import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reporting',
  templateUrl: './reporting.component.html',
  styleUrls: ['./reporting.component.css']
})
export class ReportingComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  nextBtnClick(){
    this.router.navigateByUrl('/introduction/four-element/')
  }
  backButtonClick(){
  	this.router.navigateByUrl('/introduction/four-element/data')
  }
}
