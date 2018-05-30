import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-data-element',
  templateUrl: './data-element.component.html',
  styleUrls: ['./data-element.component.css']
})
export class DataElementComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  nextBtnClick(){
    this.router.navigateByUrl('/introduction/four-element/reporting')
  }
  backButtonClick(){
  	this.router.navigateByUrl('/introduction/four-element/questionnaire')
  }
}