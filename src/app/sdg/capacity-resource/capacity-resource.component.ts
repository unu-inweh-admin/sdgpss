import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-capacity-resource',
  templateUrl: './capacity-resource.component.html',
  styleUrls: ['./capacity-resource.component.css']
})
export class CapacityResourceComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
    quesBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-quest')
    }
    dataBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-data')
    }    
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
}
