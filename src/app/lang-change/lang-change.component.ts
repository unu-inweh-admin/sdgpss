import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import 'rxjs/add/operator/filter';
import * as $ from 'jquery';

@Component({
  selector: 'lang-change',
  templateUrl: './lang-change.component.html',
  styleUrls: ['./lang-change.component.css']
})
export class LangChangeComponent implements OnInit {
  url = "";
  username = "";

  constructor(private router: Router) {
    router.events.filter((event: any) => event instanceof NavigationEnd)
        .subscribe(event => {
          this.url = event.url;
        });
  }

  ngOnInit() {

    if (localStorage.getItem('currentUserId')) {
        this.username = JSON.parse(localStorage.getItem('currentUserId')).username;
    }
    this.url = this.router.url;

    if (window.location.href.indexOf("/fr/") > -1)
      {$(".lang_active").removeClass("lang_active")
      $(".fr-click").addClass("lang_active")}
    else if (window.location.href.indexOf("/es/") > -1)
      {$(".lang_active").removeClass("lang_active")
      $(".es-click").addClass("lang_active")}
    else if (window.location.href.indexOf("/pt/") > -1)
      {$(".lang_active").removeClass("lang_active")
      $(".pt-click").addClass("lang_active")}
    else if (window.location.href.indexOf("/ko/") > -1)
      {$(".lang_active").removeClass("lang_active")
      $(".ko-click").addClass("lang_active")}

      else if (window.location.href.indexOf("/ar/") > -1)
      {$(".lang_active").removeClass("lang_active")
      $(".ar-click").addClass("lang_active")}
    else
      {$(".lang_active").removeClass("lang_active")
      $(".eng-click").addClass("lang_active")}
  }

}
