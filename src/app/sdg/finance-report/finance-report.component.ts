import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-finance-report',
  templateUrl: './finance-report.component.html',
  styleUrls: ['./finance-report.component.css']
})
export class FinanceReportComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
    financeBtnClick(){
        this.router.navigateByUrl('/sdg/finance')
    }

}
