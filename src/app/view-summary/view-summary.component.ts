import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../_models/index';
import { AlertService, SDGComponentService, ResultService, SummaryService, StatusService } from '../_services/index';
import { Observable } from 'rxjs/Observable';

import { environment } from '../../environments/environment';
import * as html2canvas from 'html2canvas';
import * as jsPDF from 'jspdf';

@Component({
  selector: 'app-view-summary',
  templateUrl: './view-summary.component.html',
  styleUrls: ['./view-summary.component.css']
})


export class ViewSummaryComponent implements OnInit {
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
            "Aspiration": {
                "6.1.1": {},
                "6.2.1": {},
                "6.3.1": {},
                "6.3.2": {},
                "6.4.1": {},
                "6.4.2": {},
                "6.5.1": {},
                "6.5.2": {},
                "6.6.1": {}
            }
        }
      },
      "Status": {
        "name": "Status",
        "span": 1,
        "subComponents": {
            "% Goal":{
                "6.1.1": {},
                "6.2.1": {},
                "6.3.1": {},
                "6.3.2": {},
                "6.4.1": {},
                "6.4.2": {},
                "6.5.1": {},
                "6.5.2": {},
                "6.6.1": {}
            }
        }
      },
      "National Capacity": {},
      "Finance": {},
      "Policy & Institutional": {},
      "Gender Mainstreaming": {},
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
    this.objectKeys = Object.keys;
    this.summaryColumns$ = this.summaryService.getAll();
    this.summaryColumns$
    .subscribe(
       data => {
            this.extractColumns(data);
            this.extractRows(data);
            this.calculateDRR();
            this.calculateIntegrity();
            this.calculateFinance();
            this.calculatePolicy();
            this.calculateGender();
            this.calculateCapacity();
            this.calculateStatus();
       }
    )
  }
  extractColumns(data) {
        let tsch = data[2].tsch;
        for (let colm of tsch){
            let type, componentName, componentId;
            if (colm.question_category_type !== null){
                type = colm.question_category_type;
                this.qcgToSSC[type.category_group] = colm.display_text;

            }else if (colm.question_type !== null){
                type = colm.question_type.question_category_type;
                this.qcgToSSC[type.category_group] = colm.display_text;
            }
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
                    "6.1.1": {},
                    "6.2.1": {},
                    "6.3.1": {},
                    "6.3.2": {},
                    "6.4.1": {},
                    "6.4.2": {},
                    "6.5.1": {},
                    "6.5.2": {},
                    "6.6.1": {}
                }
            } else {
                this.summaryData[componentName]["subComponents"][colm.display_text] = {
                    "6.1.1": {},
                    "6.2.1": {},
                    "6.3.1": {},
                    "6.3.2": {},
                    "6.4.1": {},
                    "6.4.2": {},
                    "6.5.1": {},
                    "6.5.2": {},
                    "6.6.1": {}
                }
            }
        }
        this.columnHeading = Object.keys(this.summaryData);
   }
   extractRows(data){
        let tsrh = data[3].tsrh;
        this.rowHeadings = tsrh;
   }
   generateResult(avg_value){
        let result_obj = { 
            "class":"",
            "result":""
        }
        if (avg_value === 9999 || avg_value === 999900){
            result_obj.class = "blue"
            result_obj.result = "No evidence"
        } else if(avg_value > 66){
            result_obj.class = "green"
            result_obj.result = "Significant"
        } else if(avg_value > 33){
            result_obj.class = ""
            result_obj.result = "Adequate"
        } else if(avg_value >= 0){
            result_obj.class = "red"
            result_obj.result = "Inadequate"
        }
        return result_obj
    }
    generateStatusResult(avg_value){
        let result_obj = { 
            "class":"",
            "result":""
        }
        avg_value *= 100;
        result_obj.result = avg_value + "%"
        if (avg_value === 9999 || avg_value === 999900 || isNaN(avg_value)){
            result_obj.class = "blue"
            result_obj.result = "No evidence"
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
        this.drrResults$.subscribe(
            data => {
                let curr_qcat_name;
                let count_obj = {
                    "count_non_empty": 0,
                    "count_unknown": 0,
                    "count_yes": 0
                }
                let value_obj = {
                    "r11_value": 0, 
                    "r12_value": 0
                }
                for(let row of data){
                    curr_qcat_name = row.question_category_group;
                    if(curr_qcat_name == 'Disaster Risk Reduction Strategies'){
                        this.calculateDRRStrategies(row, count_obj);
                    }
                    else if(curr_qcat_name == 'Disaster Risk Information and Assessments'){
                        this.calculateDRRAssessments(row, count_obj);
                    }
                    else if(curr_qcat_name == 'Infrastructure'){
                        this.calculateDRRInfrastructure(row, value_obj);
                    }
                }
            }
        )
    }
    calculateDRRStrategies(row, count_obj){
        count_obj.count_non_empty++;
        if(row.value == 'Unknown'){
            count_obj.count_unknown++;
        }
        else if(row.value == 'Yes'){
            count_obj.count_yes++;
        }
        if (row.question_category_type_name == 'r7'){
            let avg_value;
            if(count_obj.count_unknown == 7)
                avg_value = 9999;
            else{
                avg_value = count_obj.count_yes/(count_obj.count_non_empty);
                avg_value *= 100;
            }
            count_obj.count_unknown = 0; 
            count_obj.count_yes = 0;
            count_obj.count_non_empty = 0;
            let result = this.generateResult(avg_value);
            let sub_category = row.sub_category.substring(1);
            if(this.qcgToSSC[row.question_category_group] !== undefined)
                this.summaryData["DRR/Resilience"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
        }
    }
    calculateDRRAssessments(row, count_obj){
        count_obj.count_non_empty++;
        if(row.value=='Unknown'){
            count_obj.count_unknown++;
        }
        else if(row.value=='Yes'){
            count_obj.count_yes++;
        }
        if (row.question_category_type_name == 'r10'){
            let avg_value;
            if(count_obj.count_unknown == 3)
                avg_value = 9999;
            else {
                avg_value = count_obj.count_yes/(count_obj.count_non_empty);
                avg_value *= 100;
            }
            count_obj.count_unknown = 0;
            count_obj.count_yes = 0;
            count_obj.count_non_empty = 0;
            let result = this.generateResult(avg_value);
            let sub_category = row.sub_category.substring(1);
            if(this.qcgToSSC[row.question_category_group] !== undefined)
                this.summaryData["DRR/Resilience"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
        }
    }
    calculateDRRInfrastructure(row, value_obj){
        if(row.question_type_name == 'r11'){
            value_obj.r11_value = Number(row.value);
        }
        else if(row.question_type_name == 'r12'){
            value_obj.r12_value = Number(row.value);
        }
        if (row.question_category_type_name == 'r15'){
            let avg_value = ((100-value_obj.r11_value)+value_obj.r12_value)/2;
            let result = this.generateResult(avg_value);
            let sub_category = row.sub_category.substring(1);
            if(this.qcgToSSC[row.question_category_group] !== undefined)
                this.summaryData["DRR/Resilience"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
        }
    }

    // ==========================Integrity==============================
    calculateIntegrity(){
        let integrity_comp = environment.component.transparency;
        this.integrityResults$ = this.resultService.getSummaryResults(integrity_comp);
        this.integrityResults$.subscribe(
            data => {
                let curr_qcat_name;
                let count_obj = {
                    "count_non_empty": 0,
                    "count_yes": 0,
                    "count_3_5": 0
                }
                for(let row of data){
                   curr_qcat_name = row.question_category_group;
                   if(curr_qcat_name != ''){
                        count_obj.count_non_empty++;
                        if(row.value=='Yes'){
                            count_obj.count_yes++;
                        }
                        else if (row.value=='Unknown' || row.value=='Not applicable'){
                            count_obj.count_3_5++;
                        }
                        if (row.question_type_name == 't2a' || 
                            row.question_type_name == 't3d' ||
                            row.question_type_name == 't4e' ||
                            row.question_type_name == 't5h' ||
                            row.question_type_name == 't6e'){
                            let avg_value;
                            if (count_obj.count_non_empty == count_obj.count_3_5){
                                avg_value = 9999;
                            }
                            else {
                                avg_value = count_obj.count_yes/(count_obj.count_non_empty);
                                avg_value *= 100;
                            }
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);
                            let result = this.generateResult(avg_value);
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Integrity"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                            count_obj.count_yes = 0;
                            count_obj.count_3_5 = 0;
                            count_obj.count_non_empty = 0;
                        }
                    }
                }
            }
        )
    }
    // ==========================Finance==============================
    calculateFinance(){
        let finance_comp = environment.component.finance;
        this.financeResults$ = this.resultService.getSummaryResults(finance_comp);
        this.financeResults$.subscribe(
            data => {
                let curr_qcat_name = "", 
                    available_funds = 0, needed_funds = 0, total_available_funds = 0,
                    all_3_flows = true, count_1_flows = 0, 
                    all_3_accountability = true, count_1_accountability = 0,
                    all_3_sources = true, count_1_sources = 0, 
                    all_3_equity = true, count_1_equity = 0

                for(let row of data){
                    curr_qcat_name = row.question_category_type_name;

                    //======================Adequacy of financial flows======================
                    if(curr_qcat_name == "f2"){
                        available_funds = parseInt(row.value);
                    } else if(curr_qcat_name == "f3"){
                        needed_funds = parseInt(row.value);
                        total_available_funds = available_funds / needed_funds
                    } else if(curr_qcat_name == "f4" || curr_qcat_name == "f5" || curr_qcat_name == "f6" ||
                            curr_qcat_name == "f7" || curr_qcat_name == "f8" || curr_qcat_name == "f9" ||
                            curr_qcat_name == "f10" || curr_qcat_name == "f11"){
                        
                        all_3_flows = (row.value_weight == 3 && all_3_flows);
                        if (row.value_weight == 1){
                            count_1_flows++;
                        }
                        if (curr_qcat_name == "f11"){
                            let res_val = 9999;
                            if (!all_3_flows){
                                res_val = count_1_flows/8
                                res_val = (res_val + total_available_funds) / 2
                                res_val *= 100
                            }
                            all_3_flows = true
                            count_1_flows = 0;
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);
                            let result = this.generateResult(res_val);

                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Finance"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                    //======================Accounta-bility====================== 
                    else if(curr_qcat_name == "f13"){
                        all_3_accountability = (row.value_weight == 3 && all_3_accountability);
                        if (row.value_weight == 1){
                            count_1_accountability++;
                        }
                        if (row.question_type_name == "f13d"){
                            let res_val = 9999;
                            if (!all_3_accountability){
                                res_val = count_1_accountability/4
                                res_val *= 100
                            }

                            all_3_accountability = true
                            count_1_accountability = 0
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(res_val);
                            
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Finance"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                    //======================Funding Sources======================
                    else if(curr_qcat_name == "f14" || curr_qcat_name == "f15" || curr_qcat_name == "f16" ||
                            curr_qcat_name == "f17" || curr_qcat_name == "f18"){
                        all_3_sources = (row.value_weight == 3 && all_3_sources);
                        if (row.value_weight == 1){
                              count_1_sources++;
                        }
                        if (curr_qcat_name == "f18"){
                            let res_val = 9999;
                            if (!all_3_sources){
                                res_val = count_1_sources/5
                                res_val *= 100
                            }

                            all_3_sources = true
                            count_1_sources = 0
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(res_val);

                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Finance"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                    //======================Financing for equity======================
                    else if(curr_qcat_name == "f19" || curr_qcat_name == "f20"){
                        all_3_equity = (row.value_weight == 3 && all_3_equity);
                        if (row.value_weight == 1){
                          count_1_equity++;
                        }
                        if (row.question_type_name == "f20k"){
                            var res_val = 9999;
                            if (!all_3_equity){
                                res_val = count_1_equity/12
                                res_val *= 100
                            }

                            all_3_equity = true
                            count_1_equity = 0
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(res_val);

                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Finance"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                }
            }
        )
    }
    // ==========================Policy & Institutional==============================
    calculatePolicy(){
        let policy_comp = environment.component.policy;
        this.policyResults$ = this.resultService.getSummaryResults(policy_comp);
        this.policyResults$.subscribe(
            data => {
                let all_3 = true, count_1 = 0, count_non_empty = 0;
                let curr_qcat_name = '', curr_qtype_name = '';
                for(let row of data){
                    curr_qcat_name = row.question_category_type_name;
                    curr_qtype_name = row.question_type_name;
                    if(curr_qcat_name == 'p6' || curr_qcat_name == 'p8' || curr_qcat_name == 'p9'){
                        count_non_empty++;
                        all_3 = (row.value_weight == 3 && all_3);
                        if(row.value_weight == 1)
                            count_1++;
                        if(curr_qtype_name == '6j' || curr_qtype_name == '8p' || curr_qtype_name == '9m'){
                            let response_value;
                            if(all_3)
                                response_value = 9999;
                            else {
                                response_value = count_1/count_non_empty;
                                response_value *= 100
                            }

                            all_3 = true
                            count_1 = 0
                            count_non_empty = 0;
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(response_value);
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Policy & Institutional"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    } else if(curr_qcat_name == 'p14'){
                        let response_value;
                        if (curr_qtype_name == '14a'){
                            if(row.value_weight == 1)
                                response_value = 1;
                            if(row.value_weight == 2)
                                response_value = 0.75;
                            if(row.value_weight == 3)
                                response_value = 0.5;
                            if(row.value_weight == 4)
                                response_value = 0;
                            response_value *= 100
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(response_value);
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Policy & Institutional"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                }
            }
        )
    }
    // ==========================Gender Mainstreaming==============================
    calculateGender(){
        let gender_comp = environment.component.gender;
        this.genderResults$ = this.resultService.getSummaryResults(gender_comp);
        this.genderResults$.subscribe(
            data => {
                let staff_count = 0, staff_male = 0, staff_female = 0, staff_per = 0,
                    rep_count = 0, rep_male = 0, rep_female = 0, rep_per = 0;
                let all_3_national = true, count_1_national = 0, count_non_empty_national = 0;
                let count_male_senior = 0, count_male_director = 0,
                    count_female_senior = 0, count_female_director = 0;
                for(let row of data){
                    let resobj = row;
                    let curr_qcat_name = row.question_category_type_name;
                    let curr_qtype_name = row.question_type_name;
                    //======================National policy======================
                    if (resobj && curr_qcat_name == "g1"){
                        if(resobj.value_weight == 1){
                            count_1_national++;
                        }
                        count_non_empty_national++;
                    } else if (resobj && curr_qcat_name == "g2"){
                        if(resobj.value_weight == 1){
                            count_1_national++;
                        }
                        all_3_national = (resobj.value_weight == 3 && all_3_national);
                        count_non_empty_national++;
                    } else if (resobj && curr_qcat_name == "g3"){
                        if(resobj.value_weight == 1){
                            count_1_national++;
                        }
                        count_non_empty_national++;

                        if(curr_qtype_name == "g3b"){
                            let national_value = 9999;
                            if(!all_3_national)
                                national_value = count_1_national/count_non_empty_national;
                            
                            count_1_national = 0, count_non_empty_national =0;
                            national_value *= 100
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(national_value);
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Gender Mainstreaming"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                    //======================Governance======================
                    if(curr_qcat_name == "g6"){
                        if(curr_qtype_name == "g6m2"){
                            count_male_senior = parseInt(resobj.value);
                        } else if (curr_qtype_name == "g6m3"){
                            count_male_director = parseInt(resobj.value);
                        } else if (curr_qtype_name == "g6f2"){
                            count_female_senior = parseInt(resobj.value);
                        } else if (curr_qtype_name == "g6f3"){
                            count_female_director = parseInt(resobj.value);
                            var res_val = 9999;
                            res_val = (count_female_senior + count_female_director) / (count_female_senior + count_female_director + count_male_senior + count_male_director);
                            res_val *= 100
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(res_val);
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["Gender Mainstreaming"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                    //======================Organization main-streaming======================
                    if(curr_qcat_name == "g9"){
                        if (staff_count == 0){
                            staff_male = parseInt(resobj.value);
                        } else if (staff_count == 1){
                            staff_female = parseInt(resobj.value);
                            staff_per = (staff_female) / (staff_female + staff_male);
                            staff_count = -1;
                        } 
                        staff_count++;
                    }
                    if(curr_qcat_name == "g10"){
                        if (rep_count == 0){
                            rep_male = parseInt(resobj.value);
                        } else if (rep_count == 1){
                            rep_female = parseInt(resobj.value);
                            rep_per = (rep_female) / (rep_female + rep_male);
                            rep_count = -1;
                        } 
                        rep_count++;
                    }
                    if(curr_qcat_name == "g11"){
                        let res_val = 9999;
                        res_val = (staff_per + rep_per) / 2;
                        res_val *= 100
                        let sub_category = String(row.sub_category)
                        sub_category = sub_category.substring(1);                            
                        let result = this.generateResult(res_val);
                        if(this.qcgToSSC[row.question_category_group] !== undefined)
                            this.summaryData["Gender Mainstreaming"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                    }
                }
            }
        )
    }
    // ==========================National Capacity==============================
    calculateCapacity(){
        let capacity_comp = environment.component.capacity;
        this.genderResults$ = this.resultService.getSummaryResults(capacity_comp);
        this.genderResults$.subscribe(
            data => {
                let count_non_empty = 0, count_1 = 0, all_3 = true,  none_1 = false

                for(let row of data){
                    let resobj = row;
                    let curr_qcat_name = row.question_category_type_name;
                    let curr_qtype_name = row.question_type_name;   
                    //======================Overall current capacity======================
                    if(curr_qcat_name == "c2"){
                        let response_value = 0;
                        if(row.value_weight == 1)
                            response_value = 0.2;
                        if(row.value_weight == 2 || row.value_weight == 3)
                            response_value = 0.4;
                        if(row.value_weight == 4)
                            response_value = 0.8;
                        response_value *= 100
                        let sub_category = String(row.sub_category)
                        sub_category = sub_category.substring(1);                            
                        let result = this.generateResult(response_value);
                        if(this.qcgToSSC[row.question_category_group] !== undefined)
                            this.summaryData["National Capacity"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                    }
                    //======================Strength-ening mechanisms======================
                    else if(curr_qcat_name == 'c3'){
                        if(curr_qtype_name != "Details"){
                            count_non_empty++;
                            if(resobj.value_weight == 1)
                                count_1++;
                        }
                        if( ['None', 'Other','Details'].indexOf(curr_qtype_name) < 0)
                            all_3 = (resobj.value_weight == 3 && all_3);
                        else if (curr_qtype_name == "None")
                            none_1 = (resobj.value_weight == 1);
                        if (curr_qtype_name == 'Other'){
                            var v,response_value;
                            if(all_3)
                                v = 9999;
                            else if (none_1)
                                v = 0;
                            else
                                v = count_1/count_non_empty;
                            response_value = v;
                            all_3 = true, none_1 = false, count_1 = 0, count_non_empty = 0;
                            response_value *= 100
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(response_value);
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["National Capacity"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                    //======================Overall Progress======================
                    else if(curr_qcat_name == 'c4'){
                        if(curr_qtype_name != "Details"){
                            count_non_empty++;
                            if(resobj.value_weight == 1)
                               count_1++;
                        }
                        if( ['Other','Details'].indexOf(curr_qtype_name) < 0)
                            all_3 = (resobj.value_weight == 3 && all_3);
                        if (curr_qtype_name == 'Other'){
                            var response_value;
                            if(all_3)
                                response_value = 9999;
                            else
                                response_value = count_1/count_non_empty;
                            all_3 = true, none_1 = false, count_1 = 0, count_non_empty = 0;
                            response_value *= 100
                            let sub_category = String(row.sub_category)
                            sub_category = sub_category.substring(1);                            
                            let result = this.generateResult(response_value);
                            if(this.qcgToSSC[row.question_category_group] !== undefined)
                                this.summaryData["National Capacity"]["subComponents"][this.qcgToSSC[row.question_category_group]][sub_category] = result;
                        }
                    }
                }
            }
        )
    }
    // ==========================Status==============================
    calculateStatus(){
        this.statusService.prepareForStatusResult()
        .subscribe((data)=>{
            this.statusService.calculateStatusResult(data)
            .subscribe((data)=>{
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
}
