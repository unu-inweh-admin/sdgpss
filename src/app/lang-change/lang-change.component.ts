import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import 'rxjs/add/operator/filter';

@Component({
  selector: 'lang-change',
  templateUrl: './lang-change.component.html',
  styleUrls: ['./lang-change.component.css']
})
export class LangChangeComponent implements OnInit {
  url = "";
  // constructor(private router: Router) {
  //   router.events.subscribe((url:any) => console.log(url));
  //  }

  constructor(private router: Router) {
    router.events.filter((event: any) => event instanceof NavigationEnd)
        .subscribe(event => {
          this.url = event.url;
        });
    }

    ngOnInit() {
      this.url = this.router.url;
  }
}
