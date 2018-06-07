import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService } from '../../_services/index';
import { SDGComponent } from '../../_models/index';

@Component({
  selector: 'app-capacity-quest',
  templateUrl: './capacity-quest.component.html',
  styleUrls: ['./capacity-quest.component.css']
})
export class CapacityQuestComponent implements OnInit {
  sdgcomponent : SDGComponent;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService) { }

  ngOnInit() {
    this.sdgComponentService.getAll()
    .subscribe(
        data => {
        console.log(data);
        this.sdgcomponent = data[0];
        console.log(this.sdgcomponent);
        },
        error => {
            this.alertService.error(error);
        });
  }

}
