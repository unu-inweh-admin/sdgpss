import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-questionnaire-element',
  templateUrl: './questionnaire-element.component.html',
  styleUrls: ['./questionnaire-element.component.css']
})
export class QuestionnaireElementComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  nextBtnClick(){
    this.router.navigateByUrl('/introduction/four-element/data')
  }
  backButtonClick(){
  	this.router.navigateByUrl('/introduction/four-element/resource')
  }
}
