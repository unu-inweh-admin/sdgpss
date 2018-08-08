import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gender',
  templateUrl: './gender.component.html',
  styleUrls: ['./gender.component.css']
})
export class GenderComponent implements OnInit {

  userRole: boolean;
  constructor(private router: Router) { }

  ngOnInit() {
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
  }
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
    questBtnClick(){
        this.router.navigateByUrl('/sdg/gender-quest')
    }
    dataBtnClick(){
        this.router.navigateByUrl('/sdg/gender-data')
    }
    reportBtnClick(){
        this.router.navigateByUrl('/sdg/gender-report')
    }
}

