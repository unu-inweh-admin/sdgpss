import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../_models/index';
import { AlertService, SDGComponentService, ResultService, SummaryService } from '../_services/index';
import { StatusService } from '../_services/status.service'
import { Observable } from 'rxjs/Observable';
import { Subscription } from 'rxjs/Subscription';
import { environment } from '../../environments/environment';
import * as GlobalVariables from '../sdg/globals/globals';
import * as html2canvas from 'html2canvas';
import * as jsPDF from 'jspdf';
import * as $ from 'jquery';
import { debug } from 'util';

@Component({
  selector: 'app-view-summary',
  templateUrl: './view-summary.component.html',
  styleUrls: ['./view-summary.component.css']
})

export class ViewSummaryComponent implements OnInit, OnDestroy {

  lang = 1;
  translation: any;
  is_country_fp = false;
  admin_url = environment.url_django;
  summaryColumns$ : Observable<any>;
  columnHeading: Array<any>;
  rowHeadings: Array<any>;
  objectKeys : Object;
  qcgToSSC : Object = {};

  drrResults$ : Observable<ResultData[]>;
  integrityResults$ : Observable<ResultData[]>;
  financeResults$ : Observable<ResultData[]>;
  policyResults$ : Observable<ResultData[]>;
  genderResults$ : Observable<ResultData[]>;
  capacityResults$ : Observable<ResultData[]>;

  subscription1:Subscription;
  subscription2:Subscription;
  subscription3:Subscription;
  subscription4:Subscription;
  subscription5:Subscription;
  subscription6:Subscription;
  subscription7:Subscription;
  subscription8:Subscription;

  summaryData : Object = {
    "Target": {
      "name": "Water-related SDG Targets",
      "span": 2,
      "subComponents": {"id":{},"targets":{}}
    },
    "Indicator": {
      "name": "Indicator",
      "span": 2,
      "subComponents": {"id":{}, "indicators":{}}
    },
//    "National Aspiration": {
//      "name": "National Aspiration",
//      "span": 1,
//      "subComponents": {
//        "Aspiration": {
//          "6.1.1": {}, "6.2.1": {}, "6.3.1": {}, "6.3.2": {}, "6.4.1": {},
//          "6.4.2": {}, "6.5.1": {}, "6.5.2": {}, "6.6.1": {}
//        }
//      }
//    },
//    "Status": {
//      "name": "Status",
//      "span": 1,
//      "subComponents": {
//        "% Goal":{
//          "6.1.1": {}, "6.2.1": {}, "6.3.1": {}, "6.3.2": {}, "6.4.1": {},
//          "6.4.2": {}, "6.5.1": {}, "6.5.2": {}, "6.6.1": {}
//        }
//      }
//    },
    "Capacity": {},
    "Finance": {},
    "Policy & Institutional": {},
    "Gender": {},
    "DRR/Resilience": {},
    "Integrity": {}
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private summaryService: SummaryService,
    private statusService: StatusService) { }

  ngOnInit() {
        var currentUserId = JSON.parse(localStorage.getItem('currentUserId'));
        if(currentUserId)
        this.is_country_fp = currentUserId.country_focal_point;
    
    if (window.location.href.indexOf("/fr/") > -1)
      this.lang=2;
    else if (window.location.href.indexOf("/es/") > -1)
      this.lang=3;
    else
      this.lang=1;
    this.translation = GlobalVariables.option_translations[this.lang];
    
    //this.no_evidence = this.translation["No evidence"]

    this.objectKeys = Object.keys;
    this.summaryColumns$ = this.summaryService.getAll();
    this.subscription1 = this.summaryColumns$.subscribe( data => {
      console.log('data');
      console.log(data);
        this.extractColumns(data);
        this.extractRows(data);
        this.calculateDRR();
        this.calculateIntegrity();
        this.calculateFinance();
        this.calculatePolicy();
        this.calculateGender();
        this.calculateCapacity();
//        this.calculateStatus();
        console.log('this.summaryData');
        console.log(this.summaryData);

      });
  }

  homeBtnClick(){
      this.router.navigateByUrl('/')
  }
  capacityBtnClick(){
      this.router.navigateByUrl('/sdg/capacity-resource')
  }
  statusBtnClick(){
      this.router.navigateByUrl('/sdg/status')
  }
  financeBtnClick(){
      this.router.navigateByUrl('/sdg/finance')
  }
  integrityBtnClick(){
      this.router.navigateByUrl('/sdg/transparency')
  }
  genderBtnClick(){
      this.router.navigateByUrl('/sdg/gender')
  }
  policyBtnClick(){
      this.router.navigateByUrl('/sdg/policy')
  }
  register1Click(){
      this.router.navigateByUrl('/register')
  }
  resilienceBtnClick(){
      this.router.navigateByUrl('/sdg/resilience')
  }
  logoutClick(){
    localStorage.setItem('editmode', '0');
    this.router.navigateByUrl('/login')
  }

  profileClick(){
    this.router.navigateByUrl('/profile')
  }
  feedbackClick(){
      this.router.navigateByUrl('/feedback')
  }
    manageTeamClick(){
        this.router.navigateByUrl('/manage-team')
    }
  extractColumns(data) {

      let tsch = data[2].tsch;
      for (let colm of tsch){
        let type, componentName, componentId;
        if (colm.question_category_type !== null){
          type = colm.question_category_type;
          this.qcgToSSC[type.category_group] = colm.display_text;
        }
        else if (colm.question_type !== null){
          type = colm.question_type.question_category_type;
          this.qcgToSSC[type.category_group] = colm.display_text;
        }
        componentName = type.component.name;
        componentId = type.component.id;

        if(componentName=='Gender Mainstreaming')
          componentName='Gender'
        if(componentName=='National Capacity')
          componentName='Capacity'
        this.summaryData[componentName]["id"] = componentId
        if (this.summaryData[componentName]["span"] === undefined)
          this.summaryData[componentName]["span"] = 1;
        else
          this.summaryData[componentName]["span"] += 1;
        if (this.summaryData[componentName]["subComponents"] === undefined) {
          this.summaryData[componentName]["subComponents"] = {}
          this.summaryData[componentName]["subComponents"][colm.display_text] = {
          "6.1.1": {}, "6.2.1": {}, "6.3.1": {}, "6.3.2": {}, "6.4.1": {},
          "6.4.2": {}, "6.5.1": {}, "6.5.2": {}, "6.6.1": {}
          }
        }
        else {
          this.summaryData[componentName]["subComponents"][colm.display_text] = {
          "6.1.1": {}, "6.2.1": {}, "6.3.1": {}, "6.3.2": {}, "6.4.1": {},
          "6.4.2": {}, "6.5.1": {}, "6.5.2": {}, "6.6.1": {}
          }
        }
      }
      this.columnHeading = Object.keys(this.summaryData);
  }

  extractRows(data){

    let targets = data[4].targets;
    let targets_ordered = [0,0,0,0,0,0];
    for(var i = 0; i< targets.length; i++){
      let indicators = targets[i].indicator;
      let indicators_ordered = [0];
      if(indicators.length == 2)
        indicators_ordered = [0,0];
      for(var j = 0; j < indicators.length; j++){
        indicators_ordered[indicators[j].order-1] = indicators[j];
      }
      targets[i].indicator = indicators_ordered;
      targets_ordered[targets[i].order-1] = targets[i];
    }

    this.rowHeadings = targets_ordered;
  }

  generateResult(avg_value){
    let result_obj = {
      "class":"",
      "result":""
    }
    if (avg_value === 9999 || avg_value === 999900){
      result_obj.class = ""
      result_obj.result = this.translation["No evidence"]
    } else if(avg_value > 66){
      result_obj.class = "green"
      result_obj.result = this.translation["Significant"]
    } else if(avg_value > 33){
      result_obj.class = "lightgreen"
      result_obj.result = this.translation["Adequate"]
    } else if(avg_value >= 0){
      result_obj.class = "red"
      result_obj.result = this.translation["Inadequate"]
    }
    return result_obj
  }

  generateResultNew(avg_value_unknown, avg_value_yes, avg_value_dev){
    let result_obj = {
      "class":"",
      "result":""
    }
    if (avg_value_unknown === 100 ){
      result_obj.class = ""
      result_obj.result = this.translation["No evidence"]
    } else if(avg_value_yes > 50 && avg_value_yes <= 100){
      result_obj.class = "green"
      result_obj.result = this.translation["Adequate"]
    } else if(avg_value_yes <= 50 && avg_value_dev < 50){
      result_obj.class = "red"
      result_obj.result = this.translation["Inadequate"]
    } else if(avg_value_dev >= 50){
      result_obj.class = "lightgreen"
      result_obj.result = "In progress"
    }
    return result_obj
  }

  generateResultRevised(per_value_yes, per_value_no, per_value_dev, per_value_unknown){
    let result_obj = {
      "class":"",
      "result":""
    }
    var arr = [per_value_yes,per_value_no,per_value_dev,per_value_unknown]
    var indexOfMaxValue = arr.indexOf(Math.max(...arr));

    if (indexOfMaxValue == 0 ){                         //1. Yes, -> 0
      result_obj.class = "green"
      result_obj.result = this.translation["Adequate"]
    } else if(indexOfMaxValue == 1){                    //2. No, -> 1
      result_obj.class = "red"
      result_obj.result = this.translation["Inadequate"]
    } else if(indexOfMaxValue == 2){                    //3. In development, -> 2
      result_obj.class = "lightgreen"
      result_obj.result = "In progress"
    } else if(indexOfMaxValue == 3){                    //4. Unknown -> 3
      result_obj.class = ""
      result_obj.result = this.translation["No evidence"]
    }
    return result_obj
  }

  generateStatusResult(avg_value){
    let result_obj = {
      "class":"",
      "result":""
    }
    if(avg_value==null || avg_value == '-Infinity' || Number.isNaN(parseFloat(avg_value)))
      result_obj.result = "Infinite Value";
    else{
      avg_value *= 100;
      result_obj.result = Math.round(avg_value).toString() + ' %';
    }

    if (avg_value === 9999 || avg_value === 999900 || isNaN(avg_value)){
      result_obj.class = "blue"
      result_obj.result = this.translation["No evidence"]
    } else if(avg_value == 100){
      result_obj.class = "green"
    } else if(avg_value > 66){
      result_obj.class = ""
    } else if(avg_value >= 0){
      result_obj.class = "red"
    }
    return result_obj
  }

  generateNationalAspirationResult(avg_value, sub_category){
    let result_obj = {
      "class":"",
      "result":""
    }
    avg_value *= 100;
    avg_value = Math.round( avg_value )
    if (avg_value === 9999 || avg_value === 999900 || isNaN(avg_value)){
      result_obj.result = "No aspiration"
    } else if(sub_category === "6.1.1"){
      result_obj.result = avg_value + "% of population using safely managed drinking water services"
    } else if(sub_category === "6.2.1"){
      result_obj.result = avg_value + "% of population using safely managed sanitation and hand-washing services"
    } else if(sub_category === "6.3.1"){
      result_obj.result = avg_value + "% of wastewater safely treated"
    } else if(sub_category === "6.3.2"){
      result_obj.result = avg_value + "% of water bodies with good ambient water quality"
    } else if(sub_category === "6.4.1"){
      result_obj.result = avg_value + "% change in water use efficiency"
    } else if(sub_category === "6.4.2"){
      result_obj.result = avg_value + "% reduction in freshwater withdrawal compared to available freshwater resources"
    } else if(sub_category === "6.5.1"){
      result_obj.result = avg_value + "% achievement of IWRM implementation"
    } else if(sub_category === "6.5.2"){
      result_obj.result = avg_value + "% of transboundary basin area with an operational arrangement for water cooperation"
    } else if(sub_category === "6.6.1"){
      result_obj.result = avg_value + "% change in the extent of water-related ecosystems"
    }
    return result_obj
  }
  // ==========================DRR==============================
  calculateDRR(){
    let drr_comp = environment.component.resilience;
    this.drrResults$ = this.resultService.getSummaryResults(drr_comp);
    this.subscription2 = this.drrResults$.subscribe(
      data => {
        let curr_qcat_type_name;
        let count_obj1 = {
          "count_non_empty": 0,
          "all_3": 0,
          "count_1": 0
        }
        let count_obj2 = {
          "count_non_empty": 0,
          "all_3": 0,
          "count_1": 0
        }
        let value_obj = {
          "count_non_empty": 0,
          "all_3": 0,
          "count_1": 0
        }
        for(let row of data){
          curr_qcat_type_name = row.question_category_type_name;
          if(["r1","r2","r3"].indexOf(curr_qcat_type_name) > -1){
            this.calculateDRRStrategies(row, count_obj1, curr_qcat_type_name);
          }
          else if(["r4","r8","r9","r10"].indexOf(curr_qcat_type_name) > -1){
            this.calculateDRRAssessments(row, count_obj2, curr_qcat_type_name);
          }
          else if(["r13","r15"].indexOf(curr_qcat_type_name) > -1){
            this.calculateDRRInfrastructure(row, value_obj, curr_qcat_type_name);
          }
        }
      });
  }
  calculateDRRStrategies(row, obj, curr_qcat_type_name){
    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qcat_type_name == "r3"){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/obj.count_non_empty;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["DRR/Resilience"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateDRRAssessments(row, obj, curr_qcat_type_name){
    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qcat_type_name == "r10"){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/obj.count_non_empty;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["DRR/Resilience"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateDRRInfrastructure(row, obj, curr_qcat_type_name){
    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qcat_type_name == "r15"){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/obj.count_non_empty;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["DRR/Resilience"]["subComponents"][qcg][sub_category] = result;
    }
  }
  // ==========================Integrity==============================
  calculateIntegrity(){
    let integrity_comp = environment.component.transparency;
    this.integrityResults$ = this.resultService.getSummaryResults(integrity_comp);
    this.subscription3 = this.integrityResults$.subscribe(
      data => {
        let curr_qcat_type_name, curr_qtype_name;
        let count_obj1 = {
          "count_non_empty": 0,
          "all_3": 0,
          "count_1": 0
        }
        let count_obj2 = {
          "count_non_empty": 0,
          "all_3": 0,
          "count_1": 0
        }
        let count_obj3 = {
          "count_non_empty": 0,
          "all_3": 0,
          "count_1": 0
        }
        for(let row of data){
          curr_qcat_type_name = row.question_category_type_name;
          curr_qtype_name = row.question_type_name
          if(["t1","t2","t3","t7","t4"].indexOf(curr_qcat_type_name) > -1){
            this.calculatePolicyIntegrity(row, count_obj1, curr_qcat_type_name);
          }
          else if(["t5"].indexOf(curr_qcat_type_name) > -1){
            this.calculatePublicSector(row, count_obj2, curr_qtype_name);
          }
          else if(["t6"].indexOf(curr_qcat_type_name) > -1){
            this.calculateWBProtection(row, count_obj3, curr_qtype_name);
          }
        }
      });
  }

  calculatePolicyIntegrity(row, obj, curr_qcat_type_name){
    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qcat_type_name == "t7"){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/obj.count_non_empty;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Integrity"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculatePublicSector(row, obj, curr_qtype_name){
    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qtype_name == "t5c"){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/3;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Integrity"]["subComponents"][qcg][sub_category] = result;
    }
  }

  calculateWBProtection(row, obj, curr_qtype_name){
    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qtype_name == "t6c"){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/3;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Integrity"]["subComponents"][qcg][sub_category] = result;
    }
  }
  // ==========================Finance==============================
  calculateFinanceAdequacy(curr_qcat_name, row, funds_obj, flows_obj){
    if(curr_qcat_name == "f2"){
      funds_obj.available_funds = parseInt(row.value);
    } else if(curr_qcat_name == "f3"){
      funds_obj.needed_funds = parseInt(row.value);
      funds_obj.total_available_funds = funds_obj.available_funds / funds_obj.needed_funds
    } else if(curr_qcat_name == "f4" || curr_qcat_name == "f5" || curr_qcat_name == "f6" ||
      curr_qcat_name == "f7" || curr_qcat_name == "f8" || curr_qcat_name == "f9" ||
      curr_qcat_name == "f10" || curr_qcat_name == "f11"){
      flows_obj.all_3_flows = (row.value_weight == 3 && flows_obj.all_3_flows);
      if (row.value_weight == 1){
        flows_obj.count_1_flows++;
      }
      if (curr_qcat_name == "f11"){
        let res_val = 9999;
        if (!flows_obj.all_3_flows){
          res_val = flows_obj.count_1_flows/8
          res_val = (res_val + funds_obj.total_available_funds) / 2
          res_val *= 100
        }
        flows_obj.all_3_flows = true
        flows_obj.count_1_flows = 0;
        let sub_category = String(row.sub_category)
        sub_category = sub_category.substring(1);
        let result = this.generateResult(res_val);

        let qcg = this.qcgToSSC[row.question_category_group]
        if(qcg !== undefined)
          this.summaryData["Finance"]["subComponents"][qcg][sub_category] = result;
      }
    }
  }
  calculateFinanceAccountability(row, obj){
    obj.all_3_accountability = (row.value_weight == 3 && obj.all_3_accountability);
    if (row.value_weight == 1){
      obj.count_1_accountability++;
    }
    if (row.question_type_name == "f13c"){
      let res_val = 9999;
      if (!obj.all_3_accountability){
        res_val = obj.count_1_accountability/3
        res_val *= 100
      }

      obj.all_3_accountability = true
      obj.count_1_accountability = 0
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(res_val);

      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Finance"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateFinanceSources(row, curr_qcat_name, obj){
    obj.all_3_sources = (row.value_weight == 3 && obj.all_3_sources);
    if (row.value_weight == 1){
      obj.count_1_sources++;
    }
    if (curr_qcat_name == "f18"){
      let res_val = 9999;
      if (!obj.all_3_sources){
        res_val = obj.count_1_sources/5
        res_val *= 100
      }

      obj.all_3_sources = true
      obj.count_1_sources = 0
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(res_val);

      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Finance"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateFinanceEquity(row, obj){
    obj.all_3_equity = (row.value_weight == 3 && obj.all_3_equity);
    if (row.value_weight == 1){
      obj.count_1_equity++;
    }
    if (row.question_type_name == "f20k"){
      var res_val = 9999;
      if (!obj.all_3_equity){
        res_val = obj.count_1_equity/12
        res_val *= 100
      }

      obj.all_3_equity = true
      obj.count_1_equity = 0
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(res_val);

      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Finance"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateFinance(){
    let finance_comp = environment.component.finance;
    this.financeResults$ = this.resultService.getSummaryResults(finance_comp);
    this.subscription4 = this.financeResults$.subscribe(
      data => {
        let curr_qcat_name = "",
        funds_obj = {
          "available_funds" : 0,
          "needed_funds" : 0,
          "total_available_funds" : 0
        },
        flows_obj = {
          "all_3_flows" : true,
          "count_1_flows" : 0
        },
        accountability_obj = {
          "all_3_accountability" : true,
          "count_1_accountability" : 0
        },
        sources_obj = {
          "all_3_sources" : true,
          "count_1_sources" : 0
        },
        equity_obj = {
          "all_3_equity": true,
          "count_1_equity": 0
        }

        for(let row of data){
          curr_qcat_name = row.question_category_type_name;

          if(curr_qcat_name == "f2" || curr_qcat_name == "f3" || curr_qcat_name == "f4" ||
            curr_qcat_name == "f5" || curr_qcat_name == "f6" || curr_qcat_name == "f7" ||
            curr_qcat_name == "f8" || curr_qcat_name == "f9" || curr_qcat_name == "f10" ||
            curr_qcat_name == "f11")
          {
            this.calculateFinanceAdequacy(curr_qcat_name, row, funds_obj, flows_obj);
          }
          else if(curr_qcat_name == "f13"){
            this.calculateFinanceAccountability(row, accountability_obj);
          }
          else if(curr_qcat_name == "f14" || curr_qcat_name == "f15" || curr_qcat_name == "f16" ||
            curr_qcat_name == "f17" || curr_qcat_name == "f18")
          {
            this.calculateFinanceSources(row, curr_qcat_name, sources_obj)
          }
          else if(curr_qcat_name == "f19" || curr_qcat_name == "f20"){
            this.calculateFinanceEquity(row, equity_obj)
          }
        }
      });
  }
  // ==========================Policy & Institutional==============================
  calculatePolicyEquity(row, curr_qtype_name, obj){

    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qtype_name == '6i'){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/obj.count_non_empty;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Policy & Institutional"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculatePolicyAwareness(row, curr_qtype_name, perc_ans){
    // let response_value;
    if (curr_qtype_name == '14a'){
      // if(row.value_weight == 1)
      //   response_value = 1;
      // if(row.value_weight == 2)
      //   response_value = 0.75;
      // if(row.value_weight == 3)
      //   response_value = 0.5;
      // if(row.value_weight == 4)
      //   response_value = 0;
      // response_value *= 100
    if(row.value_weight == 1)           //Adequate > Yes
      perc_ans.perc_yes=100;
    else if(row.value_weight == 2)      //In-Adequate > No
      perc_ans.perc_no=100;
    else if(row.value_weight == 3)      //None > Unknown
      perc_ans.perc_unknown=100;
    else if(row.value_weight == 4)      //In development > In development
      perc_ans.perc_dev=100;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResultRevised(perc_ans.perc_yes,perc_ans.perc_no,perc_ans.perc_dev,perc_ans.perc_unknown);
      perc_ans.perc_unknown=0;
      perc_ans.perc_yes=0;
      perc_ans.perc_dev=0;
      perc_ans.perc_no=0;
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Policy & Institutional"]["subComponents"][qcg][sub_category] = result;
    }
  }

  calculatePolicyCoordination(row, curr_qtype_name, obj, perc_ans){
    // obj.count_non_empty++;
    // obj.all_3 = (row.value_weight == 3 && obj.all_3);
    // if(row.value_weight == 1)
    //   obj.count_1++;
    // if(curr_qtype_name == '10 Default'){
    //   let response_value;
    //   if(obj.all_3)
    //     response_value = 9999;
    //   else {
    //     response_value = obj.count_1/obj.count_non_empty;
    //     response_value *= 100
    //   }
    //   obj.all_3 = true
    //   obj.count_1 = 0
    //   obj.count_non_empty = 0;
    //   let sub_category = String(row.sub_category)
    //   sub_category = sub_category.substring(1);
    //   let result = this.generateResult(response_value);
    //   let qcg = this.qcgToSSC[row.question_category_group]
    //   if(qcg !== undefined)
    //     this.summaryData["Policy & Institutional"]["subComponents"][qcg][sub_category] = result;
    // }
    if(curr_qtype_name == '10 Default'){
      if(row.value_weight == 1)           //Yes
        perc_ans.perc_yes=100;
      else if(row.value_weight == 2)      //No
        perc_ans.perc_no=100;
      else if(row.value_weight == 3)      //Unknown
        perc_ans.perc_unknown=100;
      else if(row.value_weight == 4)      //In development
        perc_ans.perc_dev=100;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResultRevised(perc_ans.perc_yes,perc_ans.perc_no,perc_ans.perc_dev,perc_ans.perc_unknown);
      perc_ans.perc_unknown=0;
      perc_ans.perc_yes=0;
      perc_ans.perc_dev=0;
      perc_ans.perc_no=0;
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Policy & Institutional"]["subComponents"][qcg][sub_category] = result;
    }
  }

  calculatePolicy(){
    let policy_comp = environment.component.policy;
    this.policyResults$ = this.resultService.getSummaryResults(policy_comp);
    this.subscription5 = this.policyResults$.subscribe(
      data => {
        let count_obj = {
          "all_3": true,
          "count_1": 0,
          "count_non_empty": 0
        },
        obj_coc = {
          "all_3": true,
          "count_1": 0,
          "count_non_empty": 0
        },
        perc_ans = {
          "perc_yes":0,
          "perc_no":0,
          "perc_unknown":0,
          "perc_dev":0
        },
        perc_ans1 = {
          "perc_yes":0,
          "perc_no":0,
          "perc_unknown":0,
          "perc_dev":0
        },
        curr_qcat_name = '', curr_qtype_name = '';
        for(let row of data){
          curr_qcat_name = row.question_category_type_name;
          curr_qtype_name = row.question_type_name;
          if(curr_qcat_name == 'p6'){
            this.calculatePolicyEquity(row, curr_qtype_name, count_obj);
          } 
          else if(curr_qcat_name == 'p10'){
            this.calculatePolicyCoordination(row, curr_qtype_name, obj_coc, perc_ans);
          }
          else if(curr_qcat_name == 'p14'){
            this.calculatePolicyAwareness(row, curr_qtype_name, perc_ans1)
          }
        }
      });
  }
  // ==========================Gender Mainstreaming==============================
  calculateGenderPolicy(resobj, curr_qcat_name, curr_qtype_name, obj){

    obj.count_non_empty_national++;
    obj.all_3_national = (resobj.value_weight == 3 && obj.all_3_national);

    if (resobj && curr_qcat_name == "g1"){
      if(resobj.value_weight == 1){
        obj.count_1_national++;
      }
      //obj.count_non_empty_national++;

      if(curr_qtype_name == "g1e"){
        let national_value = 9999;
        if(!obj.all_3_national)
          national_value = obj.count_1_national/obj.count_non_empty_national;

        obj.count_1_national = 0, obj.count_non_empty_national =0;
        national_value *= 100
        let sub_category = String(resobj.sub_category)
        sub_category = sub_category.substring(1);
        let result = this.generateResult(national_value);
        let qcg = this.qcgToSSC[resobj.question_category_group]
        if(qcg !== undefined)
          this.summaryData["Gender"]["subComponents"][qcg][sub_category] = result;
      }
    }
  }
  calculateGenderGovernancy(row, curr_qcat_name, obj){
    obj.count_non_empty++;
    obj.all_3 = (row.value_weight == 3 && obj.all_3);
    if(row.value_weight == 1)
      obj.count_1++;
    if(curr_qcat_name == 'g5'){
      let response_value;
      if(obj.all_3)
        response_value = 9999;
      else {
        response_value = obj.count_1/obj.count_non_empty;
        response_value *= 100
      }
      obj.all_3 = true
      obj.count_1 = 0
      obj.count_non_empty = 0;
      let sub_category = String(row.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[row.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Gender"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateGenderTraining(row){
    let response_value = 9999;
    if(row.value_weight == 1)
      response_value = 0.8;
    if(row.value_weight == 2)
      response_value = 0.2;
    if(row.value_weight == 4)
      response_value = 0.4;
    response_value *= 100
    let sub_category = String(row.sub_category)
    sub_category = sub_category.substring(1);
    let result = this.generateResult(response_value);
    let qcg = this.qcgToSSC[row.question_category_group]
    if(qcg !== undefined)
      this.summaryData["Gender"]["subComponents"][qcg][sub_category] = result;
  }
  calculateGender(){
    let gender_comp = environment.component.gender;
    this.genderResults$ = this.resultService.getSummaryResults(gender_comp);
    this.subscription5 = this.genderResults$.subscribe(
      data => {
        let national_obj = {
          "all_3_national": true,
          "count_1_national": 0,
          "count_non_empty_national": 0
        },
        count_obj = {
          "all_3": true,
          "count_1": 0,
          "count_non_empty": 0
        };
        for(let row of data){
          let resobj = row;
          let curr_qcat_name = row.question_category_type_name;
          let curr_qtype_name = row.question_type_name;
          if(curr_qcat_name == "g1" ){
            this.calculateGenderPolicy(resobj, curr_qcat_name, curr_qtype_name, national_obj);
          }
          else if(["g2","g3","g4_new","g4","g5"].indexOf(curr_qcat_name) > -1 ){
            this.calculateGenderGovernancy(resobj, curr_qcat_name, count_obj)
          }
          else if (curr_qcat_name == "g11") {
            this.calculateGenderTraining(resobj)
          }
        }
      });
  }
  // ==========================National Capacity==============================
  calculateCapacityOverall(row,obj){

    if(row.value_weight == 3)           //yes -> complete capacity
      obj.perc_yes=100;
    else if(row.value_weight == 4)           //unknown -> unknown
      obj.perc_unknown=100;
    else if(row.value_weight == 2)           //In-development-> partial capacity
      obj.perc_dev=100;
    else if(row.value_weight == 1)
      obj.perc_no=100;
    //After terminating condition
    let sub_category = String(row.sub_category)
    sub_category = sub_category.substring(1);
    let result = this.generateResultRevised(obj.perc_yes, obj.perc_no, obj.perc_dev, obj.perc_unknown);
    obj.perc_unknown=0;
    obj.perc_yes=0;
    obj.perc_dev=0;
    obj.perc_no=0;
    let qcg = this.qcgToSSC[row.question_category_group]
    if(qcg !== undefined)
      this.summaryData["Capacity"]["subComponents"][qcg][sub_category] = result;
  }
  calculateCapacityStrengthening(resobj, curr_qtype_name, obj){

    if(curr_qtype_name != "Details"){
      obj.count_non_empty++;
      if(resobj.value_weight == 1)
        obj.count_1++;
    }
    if( ['None', 'Other','Details'].indexOf(curr_qtype_name) < 0)
      obj.all_3 = (resobj.value_weight == 3 && obj.all_3);
    else if (curr_qtype_name == "None")
      obj.none_1 = (resobj.value_weight == 1);
    if (curr_qtype_name == 'Other'){
      var v,response_value;
      if(obj.all_3)
        v = 9999;
      else if (obj.none_1)
        v = 0;
      else
        v = obj.count_1/obj.count_non_empty;
      response_value = v;
      obj.all_3 = true, obj.none_1 = false, obj.count_1 = 0, obj.count_non_empty = 0;
      response_value *= 100
      let sub_category = String(resobj.sub_category)
      sub_category = sub_category.substring(1);
      let result = this.generateResult(response_value);
      let qcg = this.qcgToSSC[resobj.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Capacity"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateCapacityProgress(resobj, curr_qtype_name , obj){

    if(resobj.value_weight == 1)           //yes 
      obj.perc_yes++;
    else if(resobj.value_weight == 2)           //no
      obj.perc_no++;
    else if(resobj.value_weight == 3)           //Unknown
      obj.perc_unknown++;
    else if(resobj.value_weight == 4)           //Indevelopment
      obj.perc_dev++;

    //terminating condition
    if (curr_qtype_name == 'Knowledge enforced'){


      let sub_category = String(resobj.sub_category)
      sub_category = sub_category.substring(1);
      Object.keys(obj).forEach(function(key) {
        obj[key]=obj[key]/4;
      });
      let result = this.generateResultRevised(obj.perc_yes, obj.perc_no,obj.perc_dev, obj.perc_unknown);
      obj.perc_dev=0;
      obj.perc_no=0;
      obj.perc_unknown=0;
      obj.perc_yes=0;
      obj.total=0;
      let qcg = this.qcgToSSC[resobj.question_category_group]
      if(qcg !== undefined)
        this.summaryData["Capacity"]["subComponents"][qcg][sub_category] = result;
    }
  }
  calculateCapacity(){
    let capacity_comp = environment.component.capacity;
    this.genderResults$ = this.resultService.getSummaryResults(capacity_comp);
    this.subscription6 = this.genderResults$.subscribe( data => {
        let value_obj = {
          "count_non_empty": 0, "count_1": 0, "all_3": true,  "none_1": false
        }, value_obj1 = {"perc_yes":0, "perc_unknown": 0, "perc_dev": 0, "perc_no":0},
        value_obj3 = {"perc_yes":0, "perc_unknown": 0, "perc_dev": 0, "perc_no":0};


        for(let row of data){
          let resobj = row;
          let curr_qcat_name = row.question_category_type_name;
          let curr_qtype_name = row.question_type_name;
          if(curr_qcat_name == "c2"){
            this.calculateCapacityOverall(row,value_obj1);
          }
          else if(curr_qcat_name == 'c3'){
            this.calculateCapacityStrengthening(resobj, curr_qtype_name, value_obj);
          }
          else if(curr_qcat_name == 'c4'){
            let valid_qtypes = ['Human Policy','Human enforced','Knowledge policy','Knowledge enforced'];
            let valid_qtypes_number = [1,2,3,4];
            if (valid_qtypes.indexOf(curr_qtype_name) >= 0){
            this.calculateCapacityProgress(resobj, curr_qtype_name , value_obj3)
            }
          }
        }
      });
  }
  // ==========================Status==============================
  calculateStatus(){
    this.subscription7 = this.statusService.prepareForStatusResult().subscribe(
      data => {
        this.subscription8 = this.statusService.calculateStatusResult(data).subscribe(
          data => {
            let count  = 0;
            for (let row of data){
              if (row.percent_of_2030 != undefined && row.nasiv != undefined && count < 9){
                count ++;
                let sub_category = row.qcat.slice(0,5);
                let result_2030 = this.generateStatusResult(row.percent_of_2030);
                let result_nasiv = this.generateNationalAspirationResult(row.nasiv, sub_category)
                this.summaryData["Status"]["subComponents"]["% Goal"][sub_category] = result_2030;
                this.summaryData["National Aspiration"]["subComponents"]["Aspiration"][sub_category] = result_nasiv;
              }
            }
          });
      });
  }

  ngOnDestroy() {
  if(this.subscription1)
    this.subscription1.unsubscribe();
  if(this.subscription2)
    this.subscription2.unsubscribe();
  if(this.subscription3)
    this.subscription3.unsubscribe();
  if(this.subscription4)
    this.subscription4.unsubscribe();
  if(this.subscription5)
    this.subscription5.unsubscribe();
  if(this.subscription6)
    this.subscription6.unsubscribe();
  if(this.subscription7)
    this.subscription7.unsubscribe();
  if(this.subscription8)
    this.subscription8.unsubscribe();
}

  // ==========================Generate PDF==============================
  generatePDF(){
    let doc = new jsPDF('landscape');
    html2canvas(document.querySelector("#summaryTable")).then(canvas => {
      // Heading background
      doc.setDrawColor(0)
      doc.setFillColor(31,73,125)
      doc.rect(10, 10, 110, 8, 'F')
      //Heading
      doc.setTextColor(255,255,255)
      doc.setFontSize(8)
      doc.text(15, 15, 'SUMMARY VIEW: SUSTAINABLE DEVELOPMENT GOAL 6, EVIDENCE BASE')
      // Summary Table
      let height = (297 * canvas.height)/canvas.width
      let y = (210/2) - (height/2)
      doc.addImage(canvas.toDataURL("image/jpeg"), "JPEG",0,y,297,height);
      doc.save('SummaryReport.pdf');
    });
  }
    profileIconClick(){
    $('.dropdown-content').slideToggle(400, 'swing');
  }

  doTranslate(key: string){
      return this.translation[key]
  }
}
