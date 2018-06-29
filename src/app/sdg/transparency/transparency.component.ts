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
    homeBtnClick(){
        this.router.navigateByUrl('/sdg/sdg-home')
    }
}