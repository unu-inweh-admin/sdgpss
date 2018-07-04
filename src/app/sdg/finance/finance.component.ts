import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-finance',
  templateUrl: './finance.component.html',
  styleUrls: ['./finance.component.css']
})
export class FinanceComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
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
