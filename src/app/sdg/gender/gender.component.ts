import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gender',
  templateUrl: './gender.component.html',
  styleUrls: ['./gender.component.css']
})
export class GenderComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
}

