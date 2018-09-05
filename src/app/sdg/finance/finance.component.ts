import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

var COMP = environment.component.finance;

@Component({
  selector: 'app-finance',
  templateUrl: './finance.component.html',
  styleUrls: ['./finance.component.css']
})
export class FinanceComponent implements OnInit {

  userRole: boolean;
  constructor(private router: Router) { }

  ngOnInit() {
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
  }
    addQuestion(){
        this.router.navigateByUrl('/sdg/add-question/'+COMP)
    }
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
    questBtnClick(){
        this.router.navigateByUrl('/sdg/finance-quest')
    }
    dataBtnClick(){
        this.router.navigateByUrl('/sdg/finance-data')
    }
    reportBtnClick(){
        this.router.navigateByUrl('/sdg/finance-report')
    }
}
