import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sdg-header',
  templateUrl: './sdg-header.component.html',
  styleUrls: ['./sdg-header.component.css']
})
export class SdgHeaderComponent implements OnInit {

  hide_home_text = false
  hide_status_text = true
  hide_capacity_text = true
  hide_finance_text = true
  hide_policy_text = true
  hide_gender_text = true
  hide_drr_text = true
  hide_integrity_text = true

  constructor(private router: Router) { }

  ngOnInit() {
  }

   hide_all() {
        this.hide_home_text = true
        this.hide_status_text = true
        this.hide_capacity_text = true
        this.hide_finance_text = true
        this.hide_policy_text = true
        this.hide_gender_text = true
        this.hide_drr_text = true
        this.hide_integrity_text = true
   }
    logoutClick(){
        localStorage.setItem('editmode', '0');
        this.router.navigateByUrl('/login')
    }

    profileClick(){
        this.router.navigateByUrl('/profile')
    }
        
    feedbackClick(){
        this.router.navigateByUrl('/feedback')
    }    

    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
        this.hide_all();
        this.hide_home_text = false;
    }
    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-resource')
        this.hide_all();
        this.hide_capacity_text = false;
    }
    statusBtnClick(){
        this.router.navigateByUrl('/sdg/status')
        this.hide_all();
        this.hide_status_text = false;
    }
    financeBtnClick(){
        this.router.navigateByUrl('/sdg/finance')
        this.hide_all();
        this.hide_finance_text = false;
    }
    integrityBtnClick(){
        this.router.navigateByUrl('/sdg/transparency')
        this.hide_all();
        this.hide_integrity_text = false;
    }
    genderBtnClick(){
        this.router.navigateByUrl('/sdg/gender')
        this.hide_all();
        this.hide_gender_text = false;
    }
    policyBtnClick(){
        this.router.navigateByUrl('/sdg/policy')
        this.hide_all();
        this.hide_policy_text = false;
    }
    resilienceBtnClick(){
        this.router.navigateByUrl('/sdg/resilience')
        this.hide_all();
        this.hide_drr_text = false;
    }
}
