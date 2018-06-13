import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-capacity-data',
  templateUrl: './capacity-data.component.html',
  styleUrls: ['./capacity-data.component.css']
})
export class CapacityDataComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-resource')
    }    

}
