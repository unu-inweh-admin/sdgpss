import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resource-element',
  templateUrl: './resource-element.component.html',
  styleUrls: ['./resource-element.component.css']
})
export class ResourceElementComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  nextBtnClick(){
    this.router.navigateByUrl('/introduction/four-element/questionnaire')
  }
  backButtonClick(){
  	this.router.navigateByUrl('/introduction/summary')
  }
}
