import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-policy',
  templateUrl: './policy.component.html',
  styleUrls: ['./policy.component.css']
})
export class PolicyComponent implements OnInit {


  userRole: boolean;
  constructor(private router: Router) { }

  ngOnInit() {
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
  }

  quesBtnClick(){
    this.router.navigateByUrl('/sdg/policy-quest')
  }
  dataBtnClick(){
    this.router.navigateByUrl('/sdg/policy-data')
  }
  reportBtnClick(){
    this.router.navigateByUrl('/sdg/policy-report')
  } 
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
}
