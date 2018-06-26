import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Rx';

@Component({
  selector: 'app-capacity-data',
  templateUrl: './capacity-data.component.html',
  styleUrls: ['./capacity-data.component.css']
})
export class CapacityDataComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent[]>;
  results$ : Observable<Result[]>;
  // result : Result[];
  // sel: Array<Result> = [];
  qctypes : Array<QuestionCategoryType>=[];
  qtypes : Array<QuestionType>=[];
  rows: Array<Object>=[];
  rowsobj: Object;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {

    // this.results$ = this.resultService.getAll();
    this.sdgcomponent$ = this.sdgComponentService.getAll();
    this.sdgcomponent$
    .subscribe(
       data => {
          var qtindex = 0;
          var qtindexarr = [];
          var qct = data[0].question_category_type;
          this.qctypes = Array.apply(null, Array(qct.length)).map(function () {});

          for (var i=0; i < qct.length; i++){
            var span = qct[i].question_type.length;
            if(span > 1) span += 1;
            this.qctypes[qct[i].order-1] = {"name":qct[i].name,"span":span,"question_type":qct[i].question_type,
              "average": qct[i].average, "positive_response_percent": qct[i].positive_response_percent, "order":qct[i].order }
          }

          for (var i=0; i < this.qctypes.length; i++){
            var qct1 = this.qctypes[i];
            var qt = this.qctypes[i].question_type;
            var arr = Array.apply(null, Array(qt.length)).map(function () {});
            for (var j=0; j < qt.length; j++)
              arr[qt[j].order-1] = {id:qt[j].id,"name":qt[j].name,order:qt[j].order};
            for (var k=0; k < arr.length; k++){
              this.qtypes.push(arr[k]);
              qtindexarr[arr[k].id] = qtindex;
              qtindex++;
            }

            if(arr.length > 1){
              if(qct1.average){
                this.qtypes.push({id:0,"name":"Average",order:this.qtypes[this.qtypes.length-1].order});
                qtindex++;
              }
              if(qct1.positive_response_percent){
                this.qtypes.push({id:0,"name":"+ve Response %",order:this.qtypes[this.qtypes.length-1].order});
                qtindex++;
              }
            }
          }
          debugger;
          var ctar = data[0].category;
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
              var resultsarr = Array.apply(null, Array(qtindex)).map(function (x, i) { return i; });
              newrow["resultsarr"] = resultsarr;
              rows[sct.id] = newrow;
            }
          }
          this.rowsobj = rows;
          console.log(this.rows);
       },
       error => {
           this.alertService.error(error);
       });


    this.results$
      .subscribe(
        data => {
// debugger;
// for(var i=0;i<data.length;i++){
//   var res = data[0];
//   this.rowsobj[res.sub_category].resultsarr
// }

        },
        error => {
          this.alertService.error(error);
        });

  }
  capacityBtnClick(){
      this.router.navigateByUrl('/sdg/capacity-resource')
  }

}
