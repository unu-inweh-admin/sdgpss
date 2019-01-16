import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { Subscription } from 'rxjs/Subscription';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as $ from 'jquery';

var COMP = environment.component.transparency;

@Component({
  selector: 'app-transparency-data',
  templateUrl: './transparency-data.component.html',
  styleUrls: ['./transparency-data.component.css']
})
export class TransparencyDataComponent implements OnInit, OnDestroy {
  lang = 1;
  testmode = (environment.testmode || localStorage.getItem('editmode')=='1');
  admin_url = environment.url_django;
  sdgcomponent$ : Observable<SDGComponent>;
  results$ : Observable<ResultData[]>;
  subscription1:Subscription;
  subscription2:Subscription;
  qcgroups : Array<QuestionCategoryGroup>=[];
  qctypes : Array<QuestionCategoryType>=[];
  qtypes : Array<any>=[];
  rows: Array<Object>=[];
  rowsobj: Object;
  qtindexobj: Object;
  qtindexrevarr: Array<Object>;
  userRole: boolean;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService){}

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".integrity-click").addClass("header_active")
    if (window.location.href.indexOf("/fr/") > -1)
      this.lang=2;
    else if (window.location.href.indexOf("/es/") > -1)
      this.lang=3;
    else
      this.lang=1;
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
    this.results$ = this.resultService.getResultData(COMP);
    this.sdgcomponent$ = this.sdgComponentService.getAll(COMP);
    this.subscription1 = this.sdgcomponent$
    .subscribe(
       data => {

        var qtindex = 0;
        var qtindexobj = {};
        var qtindexrevarr = [];
        var qct = data['question_category_type'];
        this.qctypes = Array.apply(null, Array(qct.length)).map(function () {});

        //create an array of question category types using order as array index
        for (var i=0; i < qct.length; i++){
          var span = qct[i].question_type.length;
          if(qct[i].average)
            span += 1;
          if(qct[i].positive_response_percent)
            span += 1;
          this.qctypes[qct[i].order-1] = {"name":qct[i].name,"span":span,"question_type":qct[i].question_type,
            "category_group":qct[i].category_group, "order":qct[i].order,
            "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent }
        }
        //slice the last element is for Pool
        this.qctypes.splice(-1,1);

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
          var qtarr :any = this.qctypes[i].question_type;

          //create an array of qtypes in one qctype
          var arr = Array.apply(null, Array(qtarr.length)).map(function () {});
          for (var j=0; j < qtarr.length; j++)
            arr[qtarr[j].order-1] = {id:qtarr[j].id,"name":qtarr[j].name,order:qtarr[j].order,display_text:qtarr[j].display_text};

          //add above qtypes into the lookup table for qtypeid => qtypeindex (column order)
          //and reverse lookup columnorder => qtype
          for (var k=0; k < arr.length; k++){
            this.qtypes.push(arr[k]);
            qtindexobj[arr[k].id] = qtindex;
            qtindexrevarr[qtindex] = arr[k].name;
            qtindex++;
          }

          //move qtindex forward to add columns for avearage and response if needed
          if(qctypeobj.average){
            this.qtypes.push({id:0,"name":"Average",order:this.qtypes[this.qtypes.length-1].order, display_text: "Average"});
            qtindexrevarr[qtindex] = "Average";
            qtindex++;
          }
          if(qctypeobj.positive_response_percent){
            this.qtypes.push({id:0,"name":"+ve Response %",order:this.qtypes[this.qtypes.length-1].order, display_text: "Proportion of +ve Response for "+this.qctypes[i].category_group});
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
          this.subscription2 = this.results$
           .subscribe(
             data => {
               for(var i=0;i<data.length;i++){
                 var res = data[i];
                 var colidx = this.qtindexobj[res.question_type];
                 this.rowsobj[res.sub_category].resultsarr[colidx] = res;
               }
                //go through each row
               for(var ri in this.rowsobj){
                 var rowresults = this.rowsobj[ri].resultsarr;
                 var count_yes = 0,count_non_empty=0, count_3_5=0;
                 var curr_qcat_name = '';
                 //go through each result in the row
                 for(var rri = 0; rri < rowresults.length; rri++){
                   var resobj = rowresults[rri];
                   if(resobj)
                   curr_qcat_name = resobj.question_category_group;
                   if(curr_qcat_name != ''){
                    count_non_empty++;
                    if(resobj && resobj.value=='Yes'){//if qtype is none of these
                      count_yes++;
                    }
                    else if (resobj && (resobj.value=='Unknown' || resobj.value=='Not applicable') ){
                      count_3_5++;
                    }
                    else if (this.qtindexrevarr[rri] == 'Response'){
                      //var avg_weight = weight_sum/qcat_count;
                      var avg_value;
                      if (count_non_empty-1==count_3_5){
                        avg_value=0;
                      }
                      else {
                      avg_value = count_yes/(count_non_empty-1);
                      avg_value*=100;
                      }
                      rowresults[rri] = {value:avg_value.toFixed(2) + "%"};
                      count_yes=0;
                      count_3_5=0;
                      count_non_empty=0;
                    }
                  }
                }
                this.rows.push(this.rowsobj[ri]);
              }
              this.empty_objects([this.rowsobj,this.qtindexobj]);
              this.qtindexrevarr = null;
              data = null;
             },
             error => {
               this.alertService.error(error);
             });
             data = null;
       },
       error => {
           this.alertService.error(error);
       });
  }

empty_objects(objects_arrays){
  for (var j=0; j<objects_arrays.length; j++){
    var props = Object.getOwnPropertyNames(objects_arrays[j]);
    for (var i = 0; i < props.length; i++) {
      delete objects_arrays[j][props[i]];
    }
  }
}

ngOnDestroy() {
  //  used in template
  this.qcgroups = null;
  this.qctypes = null;
  this.qtypes = null;
  this.rows = null;

  if(this.subscription1)
    this.subscription1.unsubscribe();
  if(this.subscription2)
    this.subscription2.unsubscribe();
}

  resourcesBtnClick(){
      this.router.navigateByUrl('/sdg/transparency')
  }
  quesBtnClick(){
      this.router.navigateByUrl('/sdg/transparency-quest')
  }
  dataBtnClick(){
      this.router.navigateByUrl('/sdg/transparency-data')
  }
  reportBtnClick(){
      this.router.navigateByUrl('/sdg/transparency-report')
  }

}
