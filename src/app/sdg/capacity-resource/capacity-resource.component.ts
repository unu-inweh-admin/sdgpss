import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

var COMP = environment.component.capacity;
@Component({
  selector: 'app-capacity-resource',
  templateUrl: './capacity-resource.component.html',
  styleUrls: ['./capacity-resource.component.css']
})
export class CapacityResourceComponent implements OnInit {
  userRole: boolean;
  constructor(private router: Router) { }

  ngOnInit() {
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
  }
    addQuestion(){
        this.router.navigateByUrl('/sdg/add-question/'+COMP)
    }
    quesBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-quest')
    }
    dataBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-data')
    }
    reportBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-report')
    }        
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
}
