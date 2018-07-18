import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Rx';

@Component({
  selector: 'app-gender-data',
  templateUrl: './gender-data.component.html',
  styleUrls: ['./gender-data.component.css']
})
export class GenderDataComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent>;
  results$ : Observable<ResultData[]>;
  // result : Result[];
  // sel: Array<Result> = [];
  qcgroups : Array<QuestionCategoryGroup>=[];
  qctypes : Array<QuestionCategoryType>=[];
  qtypes : Array<QuestionType>=[];
  rows: Array<Object>=[];
  rowsobj: Object;
  qtindexobj: Object;
  qtindexrevarr: Array<Object>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {

    this.results$ = this.resultService.getResultData(4);
    this.sdgcomponent$ = this.sdgComponentService.getAll(4);
    this.sdgcomponent$
      .subscribe(
        data => {
          var qtindex = 0;
          var qtindexobj = {};
          var qtindexrevarr = [];
          var qct = data['question_category_type'];
          this.qctypes = Array.apply(null, Array(qct.length)).map(function () {});
          //create an array of question category types using order as array index
          var empty_qct_pos,empty_qct;
          for (var i=0; i < qct.length; i++){
            var span = qct[i].question_type.length;
            if(qct[i].average)
              span += 1;
            if(qct[i].positive_response_percent)
              span += 1;
            this.qctypes[qct[i].order-1] = {"name":qct[i].name,"span":span,"question_type":qct[i].question_type,
              "see_data_grouping":qct[i].see_data_grouping, "order":qct[i].order,
              "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent }
            if (qct[i].name == "The existence of gender policies within agencies involved in the development of policy for this indicator/target"){
              empty_qct_pos = qct[i].order;
              empty_qct = {"name":"","span":3,"question_type":"",
              "see_data_grouping":qct[i].see_data_grouping, "order":qct[i].order,
              "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent }
            }
          }
          //Add additional empty question category type
          if (empty_qct_pos && empty_qct){
            this.qctypes.splice(empty_qct_pos,0,empty_qct);
          }
          //create an array of question category type groups
          var qcgroup=this.qctypes[0].see_data_grouping;
          var groupspan=0;
          for (var i=0; i < this.qctypes.length; i++){
            if(this.qctypes[i].see_data_grouping == qcgroup){
              groupspan += this.qctypes[i].span;
            }
            else{
              this.qcgroups.push({"name":qcgroup,"span":groupspan});
              qcgroup = this.qctypes[i].see_data_grouping;
              groupspan = this.qctypes[i].span;
            }
          }
          this.qcgroups.push({"name":qcgroup,"span":groupspan});

          //create an array of question types using order as array index going through all qctypes and all qtypes within each qctype
          for (var i=0; i < this.qctypes.length; i++){

            var qctypeobj = this.qctypes[i];
            var qtarr = this.qctypes[i].question_type;

            //create an array of qtypes in one qctype
            var arr = Array.apply(null, Array(qtarr.length)).map(function () {});
            for (var j=0; j < qtarr.length; j++)
              arr[qtarr[j].order-1] = {id:qtarr[j].id,"name":qtarr[j].name,order:qtarr[j].order};

            //add above qtypes into the lookup table for qtypeid => qtypeindex (column order)
            //and reverse lookup columnorder => qtype
            for (var k=0; k < arr.length; k++){
              this.qtypes.push(arr[k]);
              qtindexobj[arr[k].id] = qtindex;
              qtindexrevarr[qtindex] = arr[k].name;
              qtindex++;
            }
            //move qtindex forward to add columns for proportions if needed
            if(qctypeobj.name == ""){
              this.qtypes.push({id:0,"name":"Proportion of positive responses for 'Gender-specific commitments in National policies'",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "Proportion of positive responses for 'Gender-specific commitments in National policies'";
              qtindex++;
              this.qtypes.push({id:0,"name":"Proportion of positive responses for 'Gender policies within lead Ministry/ Insitution(s)'",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "Proportion of positive responses for 'Gender policies within lead Ministry/ Insitution(s)'";
              qtindex++;
              this.qtypes.push({id:0,"name":"Proportion of positive responses for 'National policy'",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "Proportion of positive responses for 'National policy'";
              qtindex++;
            }
            //move qtindex forward to add columns for avearage and response if needed
            if(qctypeobj.average){
              this.qtypes.push({id:0,"name":"Average",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "Average";
              qtindex++;
            }
            if(qctypeobj.positive_response_percent){
              this.qtypes.push({id:0,"name":"+ve Response %",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "Response";
              qtindex++;
            }

          }
          this.qtindexobj = qtindexobj;
          this.qtindexrevarr = qtindexrevarr;
          var ctar = data['category'];
          var rows = {};
          var row = {};
          for (var c = 0; c < ctar.length; c++){
            var ct = ctar[c];
            row["catname"] = ct.name;
            var scl = ct.sub_category.length;
            row["rowspan"] = scl;
            var catrow1 = true;
            for (var sc = 0; sc < scl; sc++){
              var newrow = {catname:row["catname"], rowspan:row["rowspan"]};
              var sct = ct.sub_category[sc];
              newrow["subcatname"] = sct.name;
              newrow["catrow"] = catrow1;
              if(!catrow1)
                newrow["rowspan"] = 0;
              catrow1 = false;
              var resultsarr = Array.apply(null, Array(qtindex)).map(function () {});
              newrow["resultsarr"] = resultsarr;
              rows[sct.id] = newrow;
            }
          }
          this.rowsobj = rows;
          this.results$
            .subscribe(
              data => {
                for(var i=0;i<data.length;i++){
                  var res = data[i];
                  var colidx = this.qtindexobj[res.question_type];
                  this.rowsobj[res.sub_category].resultsarr[colidx] = res;
                }
                //go through each row
                var data_valid;
                for(var ri in this.rowsobj){
                  data_valid = true;
                  var rowresults = this.rowsobj[ri].resultsarr;
                  var qcat_count = 0, weight_sum = 0, none_1 = false, count_non_empty = 0, all_3 = true, count_1 = 0;
                  var all_3_gender = true, count_1_gender = 0, count_non_empty_gender = 0,
                      all_3_policy = true, count_1_policy = 0, count_non_empty_policy = 0,
                      all_3_national = true, count_1_national = 0, count_non_empty_national = 0;
                  var curr_qcat_name = '';

                  //go through each result in the row
                  for(var rri = 0; rri < rowresults.length; rri++){
                    var resobj = rowresults[rri];
                    if(resobj)
                      curr_qcat_name = resobj.question_category_type_name;
                    if (resobj && curr_qcat_name == "The presence and nature of gender-specific objectives and commitments (or gender strategy)  in national policies for this indicator/target"){
                      if(resobj.value_weight == 1){
                        count_1_gender++;
                        count_1_national++;
                      }
                      all_3_gender = (resobj.value_weight == 3 && all_3_gender);
                      count_non_empty_gender++;
                      count_non_empty_national++;
                    } else if (resobj && curr_qcat_name == "2. Do national level stakeholders (government, donors, civil society, research agencies) regularly incorporate gender considerations in studies, reviews or research commissioned to progress this target/indicator?"){
                      if(resobj.value_weight == 1){
                        count_1_national++;
                      }
                      all_3_national = (resobj.value_weight == 3 && all_3_national);
                      count_non_empty_national++;
                    } else if (resobj && curr_qcat_name == "The existence of gender policies within agencies involved in the development of policy for this indicator/target"){
                      if(resobj.value_weight == 1){
                        count_1_policy++;
                        count_1_national++;
                      }
                      all_3_policy = (resobj.value_weight == 3 && all_3_policy);
                      count_non_empty_policy++;
                      count_non_empty_national++;
                    }
                    if(curr_qcat_name == "The existence of gender policies within agencies involved in the development of policy for this indicator/target"){
                      if(!rowresults[rri]){
                        var gender_value = 0, policy_value = 0, national_value = 0;
                        if(!all_3_gender)
                          gender_value = count_1_gender/count_non_empty_gender;
                        if(!all_3_policy)
                          policy_value = count_1_policy/count_non_empty_policy;
                        if(!all_3_national || !all_3_gender || !all_3_policy)
                          national_value = count_1_national/count_non_empty_national;

                        rowresults[rri] = {value:(gender_value*100).toString()+"%"}
                        rowresults[rri+1] = {value:(policy_value*100).toString()+"%"}
                        rowresults[rri+2] = {value:(national_value*100).toString()+"%"}
                      }
                    }
                    if(curr_qcat_name == 'Capacity: Priority Needs'){
                      if(resobj && ['Other','Details'].indexOf(resobj.question_type_name) < 0){//if qtype is none of these
                        qcat_count++;
                        weight_sum += resobj.value_weight;
                      }
                      else if (this.qtindexrevarr[rri] == 'Average'){
                        var avg_weight = weight_sum/qcat_count;
                        var avg_value;
                        if (avg_weight<=1)
                          avg_value = "Not Critical";
                        else if (avg_weight<=2)
                          avg_value = "Somewhat Critical";
                        else if (avg_weight<=3)
                          avg_value = "Significantly Critical";
                        else if (avg_weight<=4)
                          avg_value = "Very Critical";
                        rowresults[rri] = {value:avg_value};
                      }
                    }
                    else if(curr_qcat_name == 'Overall Capacity')
                      continue;
                    else if(curr_qcat_name == 'Capacity Mechanisms'){
                      if(resobj){
                        if(resobj.question_type_name != "Details"){
                          count_non_empty++;
                          if(resobj.value_weight == 1)
                            count_1++;
                        }
                        if( ['None', 'Other','Details'].indexOf(resobj.question_type_name) < 0)
                          all_3 = (resobj.value_weight == 3 && all_3);
                        else if (resobj.question_type_name == "None")
                          none_1 = (resobj.value_weight == 1);
                      }
                      else if (this.qtindexrevarr[rri] == 'Response'){
                        var v,response_value;
                        if(all_3)
                          v = 9999;
                        else if (none_1)
                          v = 0;
                        else
                          v = count_1/count_non_empty;
                        if (v == 9999)
                          response_value = 0;
                        else
                          response_value = v;
                        rowresults[rri] = {value:response_value};
                        all_3 = true, none_1 = false, count_1 = 0, count_non_empty = 0;
                      }
                    }
                    else if(curr_qcat_name == 'Progress - On track?'){
                      if(resobj){
                        if(resobj.question_type_name != "Details"){
                          count_non_empty++;
                          if(resobj.value_weight == 1)
                            count_1++;
                        }
                        if( ['Other','Details'].indexOf(resobj.question_type_name) < 0)
                          all_3 = (resobj.value_weight == 3 && all_3);
                      }
                      else if (this.qtindexrevarr[rri] == 'Response'){
                        var response_value;
                        if(all_3)
                          response_value = 0;
                        else
                          response_value = count_1/count_non_empty;
                        rowresults[rri] = {value:response_value};
                        all_3 = true, none_1 = false, count_1 = 0, count_non_empty = 0;
                      }
                    }
                  }
                  for(var rri = 0; rri < rowresults.length; rri++){
                    if(!rowresults[rri])
                      data_valid = false;
                  }
                  if(data_valid)
                    this.rows.push(this.rowsobj[ri]);
                }

              },
              error => {
                this.alertService.error(error);
              });
        },
        error => {
          this.alertService.error(error);
        });
  }
  genderBtnClick(){
    this.router.navigateByUrl('/sdg/gender-resource')
  }

}
