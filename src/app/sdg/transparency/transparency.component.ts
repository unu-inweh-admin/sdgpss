import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transparency',
  templateUrl: './transparency.component.html',
  styleUrls: ['./transparency.component.css']
})
export class TransparencyComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  	quesBtnClick(){
        this.router.navigateByUrl('/sdg/transparency-quest')
    }
    dataBtnClick(){
        this.router.navigateByUrl('/sdg/transparency-data')
    }
    reportBtnClick(){
        this.router.navigateByUrl('/sdg/transparency-report')
    }  
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
}