import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../_models/index';
import { AlertService, SDGComponentService, ResultService, SummaryService } from '../_services/index';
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
  summaryColumns$ : Observable<any>;
  columnHeading: Array<any>;
  rowHeadings: Array<any>;
  objectKeys : Object;
  summaryData : Object = {
  	  "Water-related SDG Targets": {
  	  	name: "Water-related SDG Targets",
  	  	span: 2,
  	  	subComponents: {"id":{"6.1":{},"6.2":{}},"targets":{}}
  	  },
  	  "National Aspiration": {
  	  	name: "National Aspiration",
  	  	span: 1,
  	  	subComponents: {"aspiration":{}}
  	  },
	  "Status": {
	  	name: "Status",
	  	span: 1,
	  	subComponents: {"% Goal":{}}
	  },
	  "National Capacity": {
	  	name: "National Capacity",
	  	span: 3,
	  	subComponents: {"Overall current capacity":{}, "Strength-ening mechanisms":{}, "Overall Progress":{}}
	  },
	  "Finance": {
	  	name: "Finance",
	  	span: 4,
	  	subComponents: {"Adequacy of financial flows":{}, "Accounta-bility":{}, "Funding Sources":{}, "Financing for equity":{}}
	  },
	  "Policy & Institutional": {
	  	name: "Policy & Institutional",
	  	span: 3,
	  	subComponents: {"Policy for equity":{}, "Coordination &amp; cooperationy":{}, "Awareness":{}}
	  },
	  "Gender Mainstreaming": {
	  	name: "Gender Mainstreaming",
	  	span: 3,
	  	subComponents: {"National policy":{}, "Governance":{}, "Organisation main-streaming":{}}
	  },
	  "DRR/Resilience": {
	  	// name: "DRR/Resilience",
	  	// span: 3,
	  	// subComponents: {"Strategies":{}, "Information and Assessments":{}, "Infra-structure":{}}
	  },
	  "Transparency": {
	  	name: "Transparency",
	  	span: 3,
	  	subComponents: {"Policy and Integrity":{}, "Public Sector Integrity":{}, "Whistle-blower Protection":{}}
	  },
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private summaryService: SummaryService) { }

  ngOnInit() {
  	this.objectKeys = Object.keys;
	this.summaryColumns$ = this.summaryService.getAll();
    this.summaryColumns$
    .subscribe(
       data => {
       		this.extractColumns(data);
       		this.extractRows(data);
       }
    )
  }
  extractColumns(data) {
  		let tsch = data[2].tsch;
		for (let colm of tsch){
			let type, componentName, componentId;
			if (colm.question_category_type !== null)
				type = colm.question_category_type;
			if (colm.question_type !== null)
				type = colm.question_type;
			componentName = type.component.name;
			componentId = type.component.id;
			this.summaryData[componentName]["id"] = componentId
			if (this.summaryData[componentName]["span"] === undefined)
				this.summaryData[componentName]["span"] = 1;
			else
				this.summaryData[componentName]["span"] += 1;
			if (this.summaryData[componentName]["subComponents"] === undefined) {
				this.summaryData[componentName]["subComponents"] = {}
				this.summaryData[componentName]["subComponents"][colm.display_text] = {}
			} else {
				this.summaryData[componentName]["subComponents"][colm.display_text] = {}
			}
		}
  	  	this.columnHeading = Object.keys(this.summaryData);
   }
   extractRows(data){
        let tsrh = data[3].tsrh;
        this.rowHeadings = tsrh;
   }
}