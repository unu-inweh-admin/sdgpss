import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Rx';
import { environment } from '../../../environments/environment';

var COMP = environment.component.transparency;

@Component({
  selector: 'app-transparency-data',
  templateUrl: './transparency-data.component.html',
  styleUrls: ['./transparency-data.component.css']
})
export class TransparencyDataComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent>;
  results$ : Observable<ResultData[]>;
  // result : Result[];
  // sel: Array<Result> = [];
  qctypes : Array<QuestionCategoryType>=[];
  qtypes : Array<any>=[];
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

    this.results$ = this.resultService.getResultData(COMP);
    // 1 for transparency component
    this.sdgcomponent$ = this.sdgComponentService.getAll(COMP);
    this.sdgcomponent$
    .subscribe(
       data => {

          var qtindex = 0;
          var qtindexobj = {};
          var qtindexrevarr = [];
          var qct = data['question_category_type'];
          this.qctypes = Array.apply(null, Array(qct.length-1)).map(function () {});

          for (var i=0; i < qct.length - 1; i++){
            if(qct[i].name == "t1") {
              qct[i+1].question_type[0].order = 3;
              qct[i].question_type.push(qct[i+1].question_type[0]);
            } else {
              qct[i].question_type = qct[i+1].question_type
            }
          }
          qct.splice(-1,1);

          //create an array of question category types using order as array index
          for (var i=0; i < qct.length; i++){
            var span = qct[i].question_type.length;
            if (qct[i].positive_response_percent) {
              span += 1;
            }
            this.qctypes[qct[i].order-1] = {"name":qct[i].name,"span":span,"question_type":qct[i].question_type,
              "category_group":qct[i].category_group, "order":qct[i].order,
              "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent }
          }

         //create an array of question types using order as array index going through all qctypes and all qtypes within each qctype
          for (var i=0; i < this.qctypes.length; i++){

            var qctypeobj = this.qctypes[i];
            var qtarr : any = this.qctypes[i].question_type;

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
            // qctypeobj.positive_response_percent = false;
            if(qctypeobj.positive_response_percent){
              this.qtypes.push({id:0,"name":"+ve Response %",order:this.qtypes[this.qtypes.length-1].order, display_text: "+ve Response"});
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
               for(var ri in this.rowsobj){
                 var rowresults = this.rowsobj[ri].resultsarr;
                 var qcat_count = 0, weight_sum = 0, all_3 = true, none_1 = false, count_1 = 0;
                 var curr_qcat_name = '';
                 //go through each result in the row
                 for(var rri = 0; rri < rowresults.length; rri++){
                   var resobj = rowresults[rri];
                   if(resobj) {
                     curr_qcat_name = resobj.question_category_type_name;
                     if(curr_qcat_name == 't1' || curr_qcat_name == 't2'){
                         if(resobj.question_type_name == "t1a" || 
                            resobj.question_type_name == "t1b" ||
                            resobj.question_type_name == "t2a"){
                           if(resobj.value_weight == 1)
                            count_1++;
                         }
                       }
                   } else if (this.qtindexrevarr[rri] == 'Response'){
                     var v, response_value;
                     v = count_1/3;
                     response_value = v;
                     rowresults[rri] = {value:(response_value  * 100).toFixed(2) + "%"};
                     }
                   }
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
  transparencyBtnClick(){
      this.router.navigateByUrl('/sdg/transparency')
  }

}
