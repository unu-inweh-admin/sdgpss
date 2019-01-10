import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as $ from 'jquery';

@Component({
  selector: 'app-sdg-header',
  templateUrl: './sdg-header.component.html',
  styleUrls: ['./sdg-header.component.css']
})
export class SdgHeaderComponent implements OnInit {

    constructor(private router: Router) { }

    ngOnInit() {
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
        $(".header_active").removeClass("header_active")
        $(".home-click").addClass("header_active")
        this.router.navigateByUrl('/sdg/sdg-home')
    }
    capacityBtnClick(){
        $(".header_active").removeClass("header_active")
        $(".capacity-click").addClass("header_active")
        this.router.navigateByUrl('/sdg/capacity-resource')
    }
    statusBtnClick(){
        $(".header_active").removeClass("header_active")
        $(".status-click").addClass("header_active")      
        this.router.navigateByUrl('/sdg/status')
    }
    financeBtnClick(){
        $(".header_active").removeClass("header_active")
        $(".finance-click").addClass("header_active")      
        this.router.navigateByUrl('/sdg/finance')
    }
    integrityBtnClick(){
        $(".header_active").removeClass("header_active")
        $(".integrity-click").addClass("header_active")      
        this.router.navigateByUrl('/sdg/transparency')
    }
    genderBtnClick(){
        $(".header_active").removeClass("header_active")
        $(".gender-click").addClass("header_active")      
        this.router.navigateByUrl('/sdg/gender')
    }
    policyBtnClick(){
        $(".header_active").removeClass("header_active")
        $(".policy-click").addClass("header_active")      
        this.router.navigateByUrl('/sdg/policy')
    }
    resilienceBtnClick(){
        $(".header_active").removeClass("header_active")
        $(".resilience-click").addClass("header_active")      
        this.router.navigateByUrl('/sdg/resilience')
    }
}
