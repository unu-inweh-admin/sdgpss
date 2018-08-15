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
  	  	"name": "Water-related SDG Targets",
  	  	"span": 2,
  	  	"subComponents": {"id":{},"targets":{}}
  	  },
  	  "National Aspiration": {
  	  	"name": "National Aspiration",
  	  	"span": 1,
  	  	"subComponents": {
  	  		"Aspiration":{
  	  			"R6.1.1": {
  	  				"class": "blue",
  	  				"result": "No aspiration"
  	  			},
  	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
  	  		}
  	  	}
  	  },
	  "Status": {
	  	"name": "Status",
	  	"span": 1,
	  	"subComponents": {
	  		"% Goal":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
  			}
  		}
	  },
	  "National Capacity": {
	  	"name": "National Capacity",
	  	"span": 3,
	  	"subComponents": {
	  		"Overall current capacity":{
	  			"R6.1.1":{
	  				"class":"green",
	  				"result":"Significant"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Strength-ening mechanisms":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Overall Progress":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}
	  	}
	  },
	  "Finance": {
	  	"name": "Finance",
	  	"span": 4,
	  	"subComponents": {
	  		"Adequacy of financial flows":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Accounta-bility":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Funding Sources":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Financing for equity":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}
	  	}
	  },
	  "Policy & Institutional": {
	  	"name": "Policy & Institutional",
	  	"span": 3,
	  	"subComponents": {
	  		"Policy for equity":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Coordination &amp; cooperationy":{
	  			"R6.1.1":{
	  				"class":"red",
	  				"result":"Inadequate"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Awareness":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}
	  	}
	  },
	  "Gender Mainstreaming": {
	  	"name": "Gender Mainstreaming",
	  	"span": 3,
	  	"subComponents": {
	  		"National policy":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Governance":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Organisation main-streaming":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}
	  	}
	  },
	  "DRR/Resilience": {
	  // 	"name": "DRR/Resilience",
	  // 	"span": 3,
	  // 	"subComponents": {
	  // 		"Strategies":{
	  // 			"R6.1.1":{
	  // 				"class":"blue",
	  // 				"result":"No evidence"
	  // 			},
	  // 			"R6.2.1": {},
	  // 			"R6.3.1": {},
	  // 			"R6.3.2": {},
	  // 			"R6.4.1": {},
	  // 			"R6.4.2": {},
	  // 			"R6.5.1": {},
	  // 			"R6.5.2": {},
	  // 			"R6.6.1": {}
	  // 		}, "Information and Assessments":{
	  // 			"R6.1.1":{
	  // 				"class":"blue",
	  // 				"result":"No evidence"
	  // 			},
	  // 			"R6.2.1": {},
	  // 			"R6.3.1": {},
	  // 			"R6.3.2": {},
	  // 			"R6.4.1": {},
	  // 			"R6.4.2": {},
	  // 			"R6.5.1": {},
	  // 			"R6.5.2": {},
	  // 			"R6.6.1": {}
	  // 		}, "Infra-structure":{
	  // 			"R6.1.1":{
	  // 				"class":"",
	  // 				"result":"Adequate"
	  // 			},
	  // 			"R6.2.1": {},
	  // 			"R6.3.1": {},
	  // 			"R6.3.2": {},
	  // 			"R6.4.1": {},
	  // 			"R6.4.2": {},
	  // 			"R6.5.1": {},
	  // 			"R6.5.2": {},
	  // 			"R6.6.1": {}
	  // 		}
	  // 	}
	  },
	  "Transparency": {
	  	"name": "Transparency",
	  	"span": 3,
	  	"subComponents": {
	  		"Policy and Integrity":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		},"Public Sector Integrity":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}, "Whistle-blower Protection":{
	  			"R6.1.1":{
	  				"class":"blue",
	  				"result":"No evidence"
	  			},
	  			"R6.2.1": {},
	  			"R6.3.1": {},
	  			"R6.3.2": {},
	  			"R6.4.1": {},
	  			"R6.4.2": {},
	  			"R6.5.1": {},
	  			"R6.5.2": {},
	  			"R6.6.1": {}
	  		}
	  	}
	  }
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
				this.summaryData[componentName]["subComponents"][colm.display_text] = {
					"R6.1.1": {},
					"R6.2.1": {},
		  			"R6.3.1": {},
		  			"R6.3.2": {},
		  			"R6.4.1": {},
		  			"R6.4.2": {},
		  			"R6.5.1": {},
		  			"R6.5.2": {},
		  			"R6.6.1": {}
		  		}
			} else {
				this.summaryData[componentName]["subComponents"][colm.display_text] = {
					"R6.1.1": {},
					"R6.2.1": {},
		  			"R6.3.1": {},
		  			"R6.3.2": {},
		  			"R6.4.1": {},
		  			"R6.4.2": {},
		  			"R6.5.1": {},
		  			"R6.5.2": {},
		  			"R6.6.1": {}
				}
			}
		}
  	  	this.columnHeading = Object.keys(this.summaryData);
   }
   extractRows(data){
        let tsrh = data[3].tsrh;
        this.rowHeadings = tsrh;
   }
}