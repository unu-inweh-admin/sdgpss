import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-finance-data',
  templateUrl: './finance-data.component.html',
  styleUrls: ['./finance-data.component.css']
})
export class FinanceDataComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
    financeBtnClick(){
        this.router.navigateByUrl('/sdg/finance')
    }

}
