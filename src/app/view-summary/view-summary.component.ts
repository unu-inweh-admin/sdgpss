import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../_services/index';
import { Observable } from 'rxjs/Rx';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-view-summary',
  templateUrl: './view-summary.component.html',
  styleUrls: ['./view-summary.component.css']
})


export class ViewSummaryComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent>;
  results$ : Observable<ResultData[]>;
  columnHeading : Array<any>=[
	  {
	  	name:"Status",
	  	span:1
	  },
	  {
	  	name:"National Capacity",
	  	span:1
	  },
	  {
	  	name:"Finance",
	  	span:1
	  },
	  {
	  	name:"Policy & Institutional",
	  	span:1
	  },
	  {
	  	name:"Gender Mainstreaming",
	  	span:1
	  },
	  {
	  	name:"DRR/Resilience",
	  	span:1
	  },
	  {
	  	name:"Transparency",
	  	span:1
	  },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
	this.sdgcomponent$ = this.sdgComponentService.getAll(1);
    this.sdgcomponent$
    .subscribe(
       data => {
       		console.log(data)
       }
       )
  }
}