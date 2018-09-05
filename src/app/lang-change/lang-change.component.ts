import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'lang-change',
  templateUrl: './lang-change.component.html',
  styleUrls: ['./lang-change.component.css']
})
export class LangChangeComponent implements OnInit {
  url = "";
  constructor(private router: Router) { }
    ngOnInit() {
      this.url = this.router.url;
  }
}
