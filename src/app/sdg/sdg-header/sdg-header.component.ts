import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sdg-header',
  templateUrl: './sdg-header.component.html',
  styleUrls: ['./sdg-header.component.css']
})
export class SdgHeaderComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-resource')
    }
    statusBtnClick(){
        this.router.navigateByUrl('/sdg/status')
    }
    financeBtnClick(){
        this.router.navigateByUrl('/sdg/finance')
    }    
    transparencyBtnClick(){
        this.router.navigateByUrl('/sdg/transparency')
    }
    genderBtnClick(){
        this.router.navigateByUrl('/sdg/gender')
    }
    policyBtnClick(){
        this.router.navigateByUrl('/sdg/policy')
    }
    resilienceBtnClick(){
        this.router.navigateByUrl('/sdg/resilience')
    }            
}
