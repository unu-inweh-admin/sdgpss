import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { Result } from '../../_models/index';
import { AlertService, ResultService } from '../../_services/index';


@Component({
  selector: 'app-capacity-data',
  templateUrl: './capacity-data.component.html',
  styleUrls: ['./capacity-data.component.css']
})
export class CapacityDataComponent implements OnInit {
  result : Result[];  
  sel: Array<Result> = [];

  constructor(private route: ActivatedRoute,
    private router: Router,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    this.resultService.getAll()
    .subscribe(
        data => {
        this.result = data;
        console.log(this.result);
        },
        error => {
            this.alertService.error(error);
        });
  }
  capacityBtnClick(){
      this.router.navigateByUrl('/sdg/capacity-resource')
  }    

}
