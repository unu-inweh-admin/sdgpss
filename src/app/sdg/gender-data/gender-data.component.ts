import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Rx';
import { environment } from '../../../environments/environment';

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

    this.results$ = this.resultService.getResultData(environment.component.gender);
    this.sdgcomponent$ = this.sdgComponentService.getAll(environment.component.gender);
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
            if (qct[i].name == "Number of male and female paid staff in lead agency for this indicator"){
              span = 4;
            } else if (qct[i].name == "What was the level of male and female participation in at least three national-level meetings of Government and public bodies for this indicator this year?"
                      || qct[i].name == "The proportion of staff who are female, who are responsible for gender issues in the lead water ministry /agency for this indicator"
                      || qct[i].name == "What is the proportion of female representation on all national and international scientific or advisory boards that exist for this indicator?"){
              span = 1;
            }
            if(qct[i].average)
              span += 1;
            if(qct[i].positive_response_percent)
              span += 1;
            this.qctypes[qct[i].order-1] = {"name":qct[i].name,"span":span,"question_type":qct[i].question_type,
              "category_group":qct[i].category_group, "order":qct[i].order,
              "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent }
            if (qct[i].name == "The existence of gender policies within agencies involved in the development of policy for this indicator/target"){
              empty_qct_pos = qct[i].order;
              empty_qct = {"name":"","span":3,"question_type":"",
              "category_group":qct[i].category_group, "order":qct[i].order,
              "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent }
            }if (qct[i].name == "Presence of gender-sensitive training at least once a year within responsible water ministries/lead agencies;"){
              empty_qct_pos = qct[i].order;
              empty_qct = {"name":" ","span":1,"question_type":"",
              "category_group":qct[i].category_group, "order":qct[i].order,
              "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent }
            }
          }
          //Add additional empty question category type
          if (empty_qct_pos && empty_qct){
            this.qctypes.splice(empty_qct_pos,0,empty_qct);
          }
          //create an array of question category type groups
          var qcgroup=this.qctypes[0].category_group;
          var groupspan=0;
          for (var i=0; i < this.qctypes.length; i++){
            if(this.qctypes[i].category_group == qcgroup){
              groupspan += this.qctypes[i].span;
            }
            else{
              this.qcgroups.push({"name":qcgroup,"span":groupspan});
              qcgroup = this.qctypes[i].category_group;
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
            if (qctypeobj.name == "Number of male and female paid staff in lead agency for this indicator"){
              this.qtypes.push({id:0,"name":"% Junior female paid positions",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "% Junior female paid positions";
              qtindex++;
              this.qtypes.push({id:0,"name":"% Senior female paid positions",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "% Senior female paid positions";
              qtindex++;
              this.qtypes.push({id:0,"name":"% Dir/Exec female paid positions",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "% Dir/Exec female paid positions";
              qtindex++;
              this.qtypes.push({id:0,"name":"Proportion of senior women to all senior staff",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "Proportion of senior women to all senior staff";
              qtindex++;
            } else if (qctypeobj.name == "What was the level of male and female participation in at least three national-level meetings of Government and public bodies for this indicator this year?"){
              this.qtypes.push({id:0,"name":"% female contributions",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "% female contributions";
              qtindex++;
            } else if (qctypeobj.name == "The proportion of staff who are female, who are responsible for gender issues in the lead water ministry /agency for this indicator"){
              this.qtypes.push({id:0,"name":"",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "";
              qtindex++;
            } else if (qctypeobj.name == "What is the proportion of female representation on all national and international scientific or advisory boards that exist for this indicator?"){
              this.qtypes.push({id:0,"name":"",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "";
              qtindex++;
            } else if (qctypeobj.name == "Presence of gender-sensitive training at least once a year within responsible water ministries/lead agencies;"){
              this.qtypes.push({id:0,"name":"Staff Balance Average %",order:this.qtypes[this.qtypes.length-1].order});
              qtindexrevarr[qtindex] = "Staff Balance Average %";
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
                      all_3_national = true, count_1_national = 0, count_non_empty_national = 0,
                      count_male_junior = 0, count_male_senior = 0, count_male_director = 0,
                      count_female_junior = 0, count_female_senior = 0, count_female_director = 0,
                      male_contrib_junior = 0, male_contrib_senior = 0, male_contrib_director = 0,
                      female_contrib_junior = 0, female_contrib_senior = 0, female_contrib_director = 0,
                      gender_count = 0, contrib_count = 0, male_first_pos = 0, contrib_first_pos = 0,
                      staff_count = 0, staff_male = 0, staff_female = 0, staff_first_pos = 0,
                      rep_count = 0, rep_male = 0, rep_female = 0, rep_first_pos = 0,
                      staff_per = 0, rep_per = 0;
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
                    if(curr_qcat_name == "Number of male and female paid staff in lead agency for this indicator"){
                      if (resobj){
                        if (gender_count == 0){
                          count_male_junior = parseInt(resobj.value);
                          male_first_pos = rri;
                        } else if (gender_count == 1){
                          count_male_senior = parseInt(resobj.value);
                        } else if (gender_count == 2){
                          count_male_director = parseInt(resobj.value);
                        } else if (gender_count == 3){
                          count_female_junior = parseInt(resobj.value);
                        } else if (gender_count == 4){
                          count_female_senior = parseInt(resobj.value);
                        } else if (gender_count == 5){
                          count_female_director = parseInt(resobj.value);
                        }
                        gender_count++;
                      } else {
                        var res_val = 0;
                        if (gender_count == 6){
                          res_val = count_female_junior / (count_female_junior + count_male_junior);
                        } else if (gender_count == 7){
                          res_val = count_female_senior / (count_female_senior + count_male_senior);
                        } else if (gender_count == 8){
                          res_val = count_female_director / (count_female_director + count_male_director);
                        } else if (gender_count == 9){
                          res_val = (count_female_senior + count_female_director) / (count_female_senior + count_female_director + count_male_senior + count_male_director);
                        }
                        rowresults[rri] = {value:(res_val * 100).toFixed(2) + "%"}
                        gender_count++;
                      }
                    }
                    if(curr_qcat_name == "What was the level of male and female participation in at least three national-level meetings of Government and public bodies for this indicator this year?"){
                      if (resobj){
                        if (contrib_count == 0){
                          male_contrib_junior = parseInt(resobj.value);
                          contrib_first_pos = rri;
                        } else if (contrib_count == 1){
                          male_contrib_senior = parseInt(resobj.value);
                        } else if (contrib_count == 2){
                          male_contrib_director = parseInt(resobj.value);
                        } else if (contrib_count == 3){
                          female_contrib_junior = parseInt(resobj.value);
                        } else if (contrib_count == 4){
                          female_contrib_senior = parseInt(resobj.value);
                        } else if (contrib_count == 5){
                          female_contrib_director = parseInt(resobj.value);
                        }
                        contrib_count++;
                      } else {
                        var res_val = 0;
                        res_val = (female_contrib_junior + female_contrib_senior + female_contrib_director) / (female_contrib_junior + female_contrib_senior + female_contrib_director + male_contrib_junior + male_contrib_senior + male_contrib_director);
                        rowresults[rri] = {value:(res_val * 100).toFixed(2) + "%"}
                      }
                    }
                    if(curr_qcat_name == "The proportion of staff who are female, who are responsible for gender issues in the lead water ministry /agency for this indicator"){
                      if (resobj){
                        if (staff_count == 0){
                          staff_male = parseInt(resobj.value);
                          staff_first_pos = rri;
                        } else if (staff_count == 1){
                          staff_female = parseInt(resobj.value);
                        } 
                        staff_count++;
                      } else {
                        var res_val = 0;
                        staff_per = (staff_female) / (staff_female + staff_male);
                        rowresults[rri] = {value:(staff_per * 100).toFixed(2) + "%"}
                      }
                    }
                    if(curr_qcat_name == "What is the proportion of female representation on all national and international scientific or advisory boards that exist for this indicator?"){
                      if (resobj){
                        if (rep_count == 0){
                          rep_male = parseInt(resobj.value);
                          rep_first_pos = rri;
                        } else if (rep_count == 1){
                          rep_female = parseInt(resobj.value);
                        } 
                        rep_count++;
                      } else {
                        rep_per = (rep_female) / (rep_female + rep_male);
                        rowresults[rri] = {value:(rep_per * 100).toFixed(2) + "%"}
                      }
                    }
                    if(curr_qcat_name == "Presence of gender-sensitive training at least once a year within responsible water ministries/lead agencies;"){
                      if (!resobj){
                        var res_val = 0;
                        res_val = (staff_per + rep_per) / 2;
                        rowresults[rri] = {value:(res_val * 100).toFixed(2) + "%"}
                      }
                    }
                  }
                  // removing extra results
                  rowresults.splice(male_first_pos,6);
                  rowresults.splice(contrib_first_pos-6,6);
                  rowresults.splice(staff_first_pos-6-6,2);
                  rowresults.splice(rep_first_pos-6-6-2,2);
                  //removing question type starting with male or female
                  this.qtypes = this.qtypes.filter(function( obj ) {
                      return !obj.name.toLowerCase().startsWith("male") 
                          && !obj.name.toLowerCase().startsWith("female") 
                          && !obj.name.toLowerCase().startsWith("how many staff are responsible")
                          && !obj.name.toLowerCase().startsWith("what is the proportion");
                  });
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
