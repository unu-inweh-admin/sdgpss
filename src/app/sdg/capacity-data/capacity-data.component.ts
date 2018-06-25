import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Rx';

@Component({
  selector: 'app-capacity-data',
  templateUrl: './capacity-data.component.html',
  styleUrls: ['./capacity-data.component.css']
})
export class CapacityDataComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent[]>;
  result : Result[];
  sel: Array<Result> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    this.sdgcomponent$ = this.sdgComponentService.getAll();
//    this.resultService.getAll()
//    .subscribe(
//        data => {
//        this.result = data;
//        console.log(this.result);
//        },
//        error => {
//            this.alertService.error(error);
//        });
  }
  capacityBtnClick(){
      this.router.navigateByUrl('/sdg/capacity-resource')
  }

}
