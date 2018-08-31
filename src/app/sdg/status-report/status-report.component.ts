import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute} from '@angular/router';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';

import { environment } from '../../../environments/environment';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import * as $ from 'jquery';
import * as jsPDF from 'jspdf';
import * as html2canvas from 'html2canvas';

var COMP = environment.component.status;

interface Row {
  catid:number;
  scatid:number;
  qcatid:number;
  cat:string;
  cspan:number;
  scat:string;
  scspan:number;
  qcat:string;
  qcspan:number;
  nasiv:number;
  nasivspan:number;
  ssim:string;
  ssimspan:number;
  unit1:string;
  unit1span:number;
  ques:string;
  unit2:string;
  baseline:number;
  current:number;
  aspiration:number;
  change_16_17:number;
  changespan:number;
  percent_of_2030:number;
  percentspan:number;
  cat_class:string;
  scat_class:string;
}

@Component({
  selector: 'app-status-report',
  templateUrl: './status-report.component.html',
  styleUrls: ['./status-report.component.css']
})
export class StatusReportComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent>;
  results$ : Observable<Result[]>;
  rows: Array<Row>=[];
  rows_final: Array<Row>=[];
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {

    this.results$ = this.resultService.getAll(COMP);
    this.sdgcomponent$ = this.sdgComponentService.getAll(COMP);

    this.sdgcomponent$
      .subscribe(
        data => {
          var categories = data.category;
          var ordered_categories = [];
          var cl = categories.length;

          //reordering categories based on order field in each categrory
          for(var i = 0; i< cl; i++){
            ordered_categories[categories[i].order-1] = categories[i];
          }

          //reordering sub_categories based on order field in each sub_categrory
          for(var i = 0; i< cl; i++){
            var oc_sc = ordered_categories[i].sub_category;
            var oc_osc = [];
            for(var j = 0; j< oc_sc.length; j++){
              oc_osc[oc_sc[j].order-1] = oc_sc[j];
            }
            ordered_categories[i].sub_category = oc_osc;
          }

          for(var i = 0; i< cl; i++){
            var oc_sc = ordered_categories[i].sub_category;
            for(var j = 0; j< oc_sc.length; j++){
              var qc = oc_sc[j].question_category;
              var oqc = [],oqc1 = [];
              for(var k = 0; k < qc.length; k++){
                oqc[qc[k].order-1] = qc[k];
              }
                var oqci=0;
                while(!oqc[oqci]) oqci++;
                for (var m=0; m < (oqc.length-oqci); m++)
                oqc1[m] = oqc[m+oqci];
              ordered_categories[i].sub_category[j].question_category = oqc1;
            }
          }

          for(var i = 0; i< cl; i++){
            var oc_sc = ordered_categories[i].sub_category;
            for(var j = 0; j< oc_sc.length; j++){
              var qc = oc_sc[j].question_category;
              for(var k = 0; k < qc.length; k++){
                var q = qc[k].question;
                var oq = [], oq1=[];
                for(var l = 0; l < q.length; l++){
                  var qn = q[l];
                  var idx = qn.question_grp * 3 + qn.order -1;
                  oq[idx] = q[l];
                }
                var oqi=0;
                while(!oq[oqi]) oqi++;
                for (var m=0; m < (oq.length-oqi); m++)
                oq1[m] = oq[m+oqi];
                ordered_categories[i].sub_category[j].question_category[k].question = oq1;
              }
            }
          }
          data.category = ordered_categories;
          var cspans = {}, scspans = {}, qcspans = {};
          var rows1 = [];
          var cat_class = ['blue1','blue2'];
          var scat_class = ['blue3','blue4'];
//          debugger;
          for(var i = 0; i < data.category.length; i++){
            var cc = data.category[i];
            console.log(cc);
            cspans[cc.id] = 0;

            for(var j = 0; j < cc.sub_category.length; j++){
              var csc = data.category[i].sub_category[j]
              scspans[csc.id] = 0;

              for(var k = 0; k < csc.question_category.length; k++){
                var cqc = data.category[i].sub_category[j].question_category[k];
                qcspans[cqc.id] = 0;
                var qcat_qtype = cqc.question_type;
                var qgroup = 0;

                for(var l = 0; l < cqc.question.length; l++){
                  var cq = cqc.question[l];
                  var cg = cq.question_grp;

                  if(!rows1[cg]){
                  //add a row indexed by question group as soon as the first question from this group is encountered
                    rows1[cg] = {
                      catid:cc.id,
                      scatid:csc.id,
                      qcatid:cqc.id,
                      cat:cc.name,
                      cspan:0,
                      scat:csc.name,
                      scspan:0,
                      qcat:cqc.name,
                      qcspan:0,
//                      nasiv:0,
                      nasivspan:0,
                      ssim:'',
                      ssimspan:0,
                      unit1:'',
                      unit1span:0,
                      ques:cq.question_text,
                      unit2:'',
                      baseline:0,
                      current:0,
                      aspiration:0,
//                      change_16_17:0,
                      changespan:0,
//                      percent_of_2030:0,
                      percentspan:0,
                      cat_class:cat_class[i%2],
                      scat_class:scat_class[i%2]
                    }
                    //keep span values for each or c,sc and qc in separate objects
                    cspans[cc.id]++;
                    scspans[csc.id]++;
                    qcspans[cqc.id]++;
                  }
                }
              }
            }
          }
          for (var r = 1; r < rows1.length; r++){
          //assign span values for category c, subcategory sc and quesion category qc when unused
          //(i.e. in the first row for each of c,sc and qc) and make them zero after using them once

            if(cspans[rows1[r].catid]){
              rows1[r].cspan = cspans[rows1[r].catid];
              cspans[rows1[r].catid] = 0;
            }

            if(scspans[rows1[r].scatid]){
              rows1[r].scspan = scspans[rows1[r].scatid];
              scspans[rows1[r].scatid] = 0;
            }

            if(qcspans[rows1[r].qcatid]){
              rows1[r].qcspan = qcspans[rows1[r].qcatid];
              qcspans[rows1[r].qcatid] = 0;
            }
          }

          rows1[1].ssim = '';
          rows1[1].ssimspan = 1;
          rows1[2].ssim = '';
          rows1[2].ssimspan = 1;
          rows1[4].ssim = '';
          rows1[4].ssimspan = 1;
          rows1[3].ssim = 'Percentage population using safely managed drinking water services';
          rows1[3].ssimspan = 1;
          rows1[5].ssim = 'Percentage of population using safely managed sanitation and hygiene services';
          rows1[5].ssimspan = 2;
          rows1[7].ssim = 'Percentage of (hazardous) wastewater from economic activities that is safely treated';
          rows1[7].ssimspan = 4;
          rows1[11].ssim = 'Percentage of wastewater from households [sewerage and faecal sludge] that is safely treated';
          rows1[11].ssimspan = 1;
          rows1[12].ssim = 'Percentage of water bodies with good quality';
          rows1[12].ssimspan = 2;
          rows1[14].ssim = 'Change in water use efficiency of industries (including power production)';
          rows1[14].ssimspan = 2;
          rows1[16].ssim = 'Change in water use efficiency of irrigated agriculture';
          rows1[16].ssimspan = 3;
          rows1[19].ssim = 'Change in water use efficiency of water service sectors';
          rows1[19].ssimspan = 2;
          rows1[21].ssim = 'Reduction in percentage of freshwater withdrawal compared to available freshwater resources';
          rows1[21].ssimspan = 3;
          rows1[24].ssim = 'Improvement in policy, legal and strategic planning tools i.e. enabling environment';
          rows1[24].ssimspan = 1;
          rows1[25].ssim = 'Improvement in institutions and participation';
          rows1[25].ssimspan = 1;
          rows1[26].ssim = 'Improvement in management instruments';
          rows1[26].ssimspan = 1;
          rows1[27].ssim = 'Improvement in financing';
          rows1[27].ssimspan = 1;
          rows1[28].ssim = 'Percentage of total surface area of transboundary basins that have an operational arrangement for water cooperation';
          rows1[28].ssimspan = 2;
          rows1[30].ssim = 'Percentage change in wetland spatial extent';
          rows1[30].ssimspan = 1;
          rows1[31].ssim = 'Percentage change in wetland quality (wetland health or state)';
          rows1[31].ssimspan = 3;
          rows1[34].ssim = 'Percentage change in inland open water [lakes, reservoirs and rivers] quality over time [see 6.3.2]';
          rows1[34].ssimspan = 1;
          rows1[35].ssim = 'Percentage change in groundwater quality over time';
          rows1[35].ssimspan = 1;

          rows1[1].unit1span = 1;
          rows1[2].unit1 = '%';
          rows1[2].unit1span = 1;
          rows1[3].unit1 = '%';
          rows1[3].unit1span = 1;
          rows1[4].unit1 = '%';
          rows1[4].unit1span = 1;
          rows1[5].unit1 = '%';
          rows1[5].unit1span = 2;
          rows1[7].unit1 = '%';
          rows1[7].unit1span = 5;
          rows1[12].unit1 = '%';
          rows1[12].unit1span = 2;
          rows1[14].unit1 = 'USD/m3';
          rows1[14].unit1span = 2;
          rows1[16].unit1 = 'USD/m3';
          rows1[16].unit1span = 3;
          rows1[19].unit1 = 'USD/m3';
          rows1[19].unit1span = 2;
          rows1[21].unit1 = '%';
          rows1[21].unit1span = 3;
          rows1[24].unit1 = 'score (1-100)';
          rows1[25].unit1 = 'score (1-100)';
          rows1[26].unit1 = 'score (1-100)';
          rows1[27].unit1 = 'score (1-100)';
          rows1[24].unit1span = 1;
          rows1[25].unit1span = 1;
          rows1[26].unit1span = 1;
          rows1[27].unit1span = 1;
          rows1[28].unit1 = '(km2)';
          rows1[28].unit1span = 2;
          rows1[30].unit1 = '%';
          rows1[30].unit1span = 1;
          rows1[31].unit1 = '%';
          rows1[31].unit1span = 3;
          rows1[34].unit1 = '%';
          rows1[34].unit1span = 1;
          rows1[35].unit1 = '%';
          rows1[35].unit1span = 1;

          rows1[1].unit2 = '000,000 people';
          rows1[3].unit2 = '000,000 people';
          rows1[5].unit2 = '000,000 people';
          rows1[6].unit2 = '000,000 people';
          rows1[2].unit2 = '% pop.';
          rows1[4].unit2 = '% pop.';
          rows1[7].unit2 = '109 m3';
          rows1[8].unit2 = '109 m3';
          rows1[9].unit2 = '109 m3';
          rows1[10].unit2 = '109 m3';
          rows1[11].unit2 = '109 m3';
          rows1[12].unit2 = '#';
          rows1[13].unit2 = '#';
          rows1[14].unit2 = 'USD 000,000';
          rows1[15].unit2 = '000,000 m3';
          rows1[16].unit2 = 'USD 000,000';
          rows1[17].unit2 = '%';
          rows1[18].unit2 = '000,000 m3';
          rows1[19].unit2 = 'USD 000,000';
          rows1[20].unit2 = '000,000 m3';
          rows1[21].unit2 = '109 m3';
          rows1[22].unit2 = '109 m3';
          rows1[23].unit2 = '109 m3';
          rows1[24].unit2 = 'score (1-100)';
          rows1[25].unit2 = 'score (1-100)';
          rows1[26].unit2 = 'score (1-100)';
          rows1[27].unit2 = 'score (1-100)';
          rows1[28].unit2 = 'km2';
          rows1[29].unit2 = 'km2';
          rows1[30].unit2 = 'km2';
          rows1[31].unit2 = 'mm3';
          rows1[32].unit2 = 'mm3';
          rows1[33].unit2 = 'mm3';
          rows1[34].unit2 = '%';
          rows1[35].unit2 = '%';

          this.rows = rows1;

          this.results$
            .subscribe(
              data => {

                for(var i=0;i<data.length;i++){
                  var res = data[i];
                  if(res.question_type_order==1)
                    this.rows[res.question_grp]['baseline'] = parseInt(res.value);
                  if(res.question_type_order==2)
                    this.rows[res.question_grp]['current'] = parseInt(res.value);
                  if(res.question_type_order==3)
                    this.rows[res.question_grp]['aspiration'] = parseInt(res.value);
                }

                var rows1 = this.rows;
                //column4:National Aspiration-SDG indicator value (nasiv)

                rows1[1].nasivspan = 1;
                rows1[2].nasivspan = 1;
                rows1[4].nasivspan = 1;
                rows1[3].nasiv = rows1[3].aspiration/rows1[1].aspiration;
                rows1[3].nasivspan = 1;
                rows1[5].nasiv = rows1[5].aspiration/rows1[1].aspiration + rows1[6].aspiration/rows1[1].aspiration;
                rows1[5].nasivspan = 2;
                rows1[7].nasiv = (rows1[10].aspiration/rows1[9].aspiration + rows1[11].aspiration/100)/2;
                rows1[7].nasivspan = 5;
                rows1[12].nasiv = rows1[13].aspiration/rows1[12].aspiration;
                rows1[12].nasivspan = 2;
                rows1[14].nasiv =(((
                (rows1[14].aspiration/rows1[15].aspiration)-
                (rows1[14].baseline/rows1[15].baseline))/
                (rows1[14].baseline/rows1[15].baseline))+
                ((
                ((rows1[16].aspiration*(1-rows1[17].aspiration))/rows1[18].aspiration)-
                ((rows1[16].baseline*(1-rows1[17].baseline))/rows1[18].baseline))/
                ((rows1[16].baseline*(1-rows1[17].baseline))/rows1[18].baseline))+
                ((
                (rows1[19].aspiration/rows1[20].aspiration)-
                (rows1[19].baseline/rows1[20].baseline))/
                (rows1[19].baseline/rows1[20].baseline))
                )/3;
                rows1[14].nasivspan = 7;
                rows1[21].nasiv =(rows1[22].aspiration/(rows1[21].aspiration-rows1[23].aspiration));
                rows1[21].nasivspan = 3;
                rows1[24].nasiv =((rows1[24].aspiration+rows1[25].aspiration+rows1[26].aspiration+rows1[27].aspiration)/4)/100;
                rows1[24].nasivspan = 4;
                rows1[28].nasiv =rows1[28].aspiration/rows1[29].aspiration;
                rows1[28].nasivspan = 2;

                rows1[30].nasiv =((((rows1[32].aspiration-
                rows1[32].baseline)/rows1[32].baseline)+
                (((rows1[33].aspiration+rows1[34].aspiration+rows1[35].aspiration)-
                (rows1[33].baseline+rows1[34].baseline+rows1[35].baseline))/
                (rows1[33].baseline+rows1[34].baseline+rows1[35].baseline))+
                ((rows1[34].aspiration-rows1[34].baseline))))/3;
                rows1[30].nasivspan = 5;
                rows1[35].nasiv = 0;
                rows1[35].nasivspan = 1;

                //column12: Change between 2017 & 2016 baseline (change_16_17)
                rows1[1].changespan = 1;
                rows1[2].changespan = 1;
                rows1[4].changespan = 1;

                if((rows1[6].baseline+rows1[6].current)==0)
                  rows1[3].change_16_17 = 9999;
                else
                  rows1[3].change_16_17 =
                  (rows1[6].current/rows1[5].current)-
                  (rows1[6].baseline/rows1[5].baseline);
                rows1[3].changespan = 1;

                if((rows1[7].baseline+rows1[7].current+rows1[7].aspiration)==0)
                  rows1[5].change_16_17 = 9999;
                else
                  rows1[5].change_16_17 =
                  (rows1[7].current/rows1[5].current)-
                  (rows1[7].baseline/rows1[5].baseline);

                rows1[5].changespan = 1;

                if((rows1[8].baseline+rows1[8].current+rows1[8].aspiration)==0)
                  rows1[6].change_16_17 = 9999;
                else
                  rows1[6].change_16_17 =
                  (rows1[8].current/rows1[5].current)-
                  (rows1[8].baseline/rows1[5].baseline);
                rows1[6].changespan = 1;

                if((rows1[13].baseline+rows1[13].current+rows1[14].baseline+rows1[14].current)==0)
                  rows1[7].change_16_17 =9999;
                else
                  rows1[7].change_16_17 =
                  (rows1[14].current/rows1[13].current)-
                  (rows1[14].baseline/rows1[13].baseline);

                rows1[7].changespan = 4;

                if((rows1[15].baseline+rows1[15].current)==0)
                  rows1[11].change_16_17 = 9999;
                else
                  rows1[11].change_16_17 = (rows1[15].current-rows1[15].baseline)/100;
                rows1[11].changespan = 1;

                if((rows1[16].baseline+rows1[16].current+rows1[17].baseline+rows1[17].current)==0)
                  rows1[12].change_16_17 = 9999;
                else
                 rows1[12].change_16_17 =
                 (rows1[16].current/rows1[17].current)-
                 (rows1[16].baseline/rows1[17].baseline);

                rows1[12].changespan = 2;

                if((rows1[18].baseline+rows1[18].current+rows1[19].baseline+rows1[19].current)==0)
                  rows1[14].change_16_17 = 9999;
                else
                  rows1[14].change_16_17 =
                  ((rows1[18].current/rows1[19].current)-
                  (rows1[18].baseline/rows1[19].baseline))
                  /(rows1[18].baseline/rows1[19].baseline);

                rows1[14].changespan = 2;

                if((rows1[20].baseline+rows1[20].current+rows1[21].baseline+rows1[21].current+rows1[22].baseline+rows1[22].current)==0)
                  rows1[16].change_16_17 = 9999;
                else
                  rows1[16].change_16_17 =
                  (((rows1[20].current*(1-rows1[21].current))/rows1[22].current)-
                  ((rows1[20].baseline*(1-rows1[21].baseline))/rows1[22].baseline))/
                  ((rows1[20].baseline*(1-rows1[21].baseline))/rows1[22].baseline);

                rows1[16].changespan = 3;

                if((rows1[23].baseline+rows1[23].current+rows1[24].baseline+rows1[24].current)==0)
                  rows1[19].change_16_17 = 9999;
                else
                  rows1[19].change_16_17 =
                  ((rows1[23].current/rows1[24].current)-
                  (rows1[23].baseline/rows1[24].baseline))/
                  (rows1[23].baseline/rows1[24].baseline);

                rows1[19].changespan = 2;

                if((rows1[25].baseline+rows1[25].current+rows1[26].baseline+rows1[26].current+rows1[27].baseline+rows1[27].current)==0)
                  rows1[21].change_16_17 = 9999;
                else
                  rows1[21].change_16_17 =
                  ((rows1[26].current/(rows1[25].current-rows1[27].current))-
                  (rows1[26].baseline/(rows1[25].baseline-rows1[27].baseline)));

                rows1[21].changespan = 3;

                if((rows1[28].baseline+rows1[28].current)==0)
                  rows1[24].change_16_17 = 9999;
                else
                  rows1[24].change_16_17 = (rows1[28].current-rows1[28].baseline)/100;
                rows1[24].changespan = 1;

                if((rows1[29].baseline+rows1[29].current)==0)
                  rows1[25].change_16_17 = 9999;
                else
                  rows1[25].change_16_17 = (rows1[29].current-rows1[29].baseline)/100;
                rows1[25].changespan = 1;

                if((rows1[26].baseline+rows1[26].current)==0)
                  rows1[26].change_16_17 = 9999;
                else
                  rows1[26].change_16_17 = (rows1[26].current-rows1[26].baseline)/100;
                rows1[26].changespan = 1;

                if((rows1[31].baseline+rows1[31].current)==0)
                  rows1[27].change_16_17 = 9999;
                else
                  rows1[27].change_16_17 = (rows1[31].current-rows1[31].baseline)/100;
                rows1[27].changespan = 1;

                if((rows1[32].baseline+rows1[32].current)==0)
                  rows1[28].change_16_17 = 9999;
                else
                  rows1[28].change_16_17 =
                  (rows1[32].current/rows1[33].current)-
                  (rows1[32].baseline/rows1[33].baseline);

                rows1[28].changespan = 2;

                if((rows1[30].baseline+rows1[30].current)==0)
                  rows1[30].change_16_17 =9999;
                else
                  rows1[30].change_16_17 =
                  (0-(rows1[30].baseline-rows1[30].current))/rows1[30].baseline;
                rows1[30].changespan = 1;

                if((rows1[31].baseline+rows1[31].current+rows1[32].baseline+rows1[32].current+rows1[33].baseline+rows1[33].current)==0)
                  rows1[31].change_16_17 = 9999;
                else
                  rows1[31].change_16_17 =
                  ((rows1[31].current+rows1[32].current+rows1[33].current)-
                  (rows1[31].baseline+rows1[32].baseline+rows1[33].baseline))/
                  (rows1[31].baseline+rows1[32].baseline+rows1[33].baseline);
                rows1[31].changespan = 3;

                if((rows1[34].baseline+rows1[34].current)==0)
                  rows1[34].change_16_17 = 9999;
                else
                  rows1[34].change_16_17 = rows1[34].current-rows1[34].baseline;
                rows1[34].changespan = 1;

                if((rows1[35].baseline+rows1[35].current)==0)
                  rows1[35].change_16_17 = 9999;
                else
                  rows1[35].change_16_17 = 0-(rows1[35].current-rows1[35].baseline);
                rows1[35].changespan = 1;

                //column13:Percentage of 2030 National aspiration [column D] achieved in 2017 (percent_of_2030)
                rows1[1].percentspan = 1;
                rows1[2].percentspan = 1;
                rows1[4].percentspan = 1;

                if(rows1[3].current==0 && rows1[3].aspiration==0)
                  rows1[3].percent_of_2030 = 9999;
                else
                  rows1[3].percent_of_2030 = (rows1[3].current/rows1[1].current)/rows1[3].nasiv;
                rows1[3].percentspan = 1;

                if((rows1[5].current+rows1[5].aspiration+rows1[6].current+rows1[6].aspiration)==0)
                  rows1[5].percent_of_2030 = 9999;
                else
                  rows1[5].percent_of_2030 =
                  (((rows1[5].current/rows1[1].current)/(rows1[5].aspiration/rows1[1].aspiration))+
                  ((rows1[6].current/rows1[1].current)/(rows1[6].aspiration/rows1[1].aspiration)))/2;
                rows1[5].percentspan = 2;

                if((rows1[9].current+rows1[9].aspiration+rows1[10].current+rows1[10].aspiration+rows1[11].current+rows1[11].aspiration) == 0)
                  rows1[7].percent_of_2030 = 9999;
                else
                  rows1[7].percent_of_2030 =
                  ((rows1[10].current/rows1[9].current)/(rows1[10].aspiration/rows1[9].aspiration)+
                  ((rows1[11].current/rows1[11].aspiration)/100))/2;
                rows1[7].percentspan = 5;

                if((rows1[12].current+rows1[12].aspiration+rows1[13].current+rows1[13].aspiration)==0)
                  rows1[12].percent_of_2030 = 9999;
                else
                  rows1[12].percent_of_2030 =
                  (rows1[12].current/rows1[13].current)/
                  (rows1[12].aspiration/rows1[13].aspiration);
                rows1[12].percentspan = 2;

                rows1[14].percent_of_2030 =((((
                  (rows1[14].current/rows1[15].current)-
                  (rows1[14].baseline/rows1[15].baseline))/
                  (rows1[14].baseline/rows1[15].baseline))+
                  ((
                  ((rows1[16].current*(1-rows1[17].current))/rows1[18].current)-
                  ((rows1[16].baseline*(1-rows1[17].baseline))/rows1[18].baseline))/
                  ((rows1[16].baseline*(1-rows1[17].baseline))/rows1[18].baseline))+
                  ((
                  (rows1[19].current/rows1[20].current)-
                  (rows1[19].baseline/rows1[20].baseline))/
                  (rows1[19].baseline/rows1[20].baseline)))/3)/
                  rows1[14].nasiv;
                rows1[14].percentspan = 7;

                if((rows1[21].current+rows1[21].aspiration+rows1[22].current+rows1[22].aspiration+rows1[23].current+rows1[23].aspiration)==0)
                  rows1[21].percent_of_2030 = 9999;
                else
                  rows1[21].percent_of_2030 =
                  (rows1[22].current/(rows1[21].current - rows1[23].current))/rows1[21].nasiv;
                rows1[21].percentspan = 3;

                if((rows1[24].current+rows1[24].aspiration+
                rows1[25].current+rows1[25].aspiration+
                rows1[26].current+rows1[26].aspiration+
                rows1[27].current+rows1[27].aspiration)==0)
                  rows1[24].percent_of_2030 = 9999;
                else
                  rows1[24].percent_of_2030 =
                  (((rows1[24].current+rows1[25].current+rows1[26].current+rows1[27].current)/4)/rows1[24].nasiv)/100;
                rows1[24].percentspan = 4;

                if((rows1[28].current+rows1[28].aspiration+rows1[29].current+rows1[29].aspiration)==0)
                  rows1[28].percent_of_2030 = 9999;
                else
                  rows1[28].percent_of_2030 =
                  (rows1[28].current/rows1[29].current)/rows1[28].nasiv;
                rows1[28].percentspan = 2;

                rows1[30].percent_of_2030 =((((rows1[30].current-rows1[30].baseline)/rows1[30].baseline)+
                (((rows1[31].current+rows1[32].current+rows1[33].current)-
                (rows1[31].baseline+rows1[32].baseline+rows1[33].baseline))/
                (rows1[31].baseline+rows1[32].baseline+rows1[33].baseline))+
                (rows1[34].current-rows1[34].baseline))/3)/rows1[30].nasiv;
                rows1[30].percentspan = 5;

                rows1[35].percent_of_2030 = 0;
                rows1[35].percentspan = 1;

                var rows2=rows1.slice();
                rows2[2] = rows1[3];
                rows2[3] = rows1[5];
                rows2[4] = rows1[6];
                rows2[5] = rows1[2];
                rows2[6] = rows1[4];

                rows2[1].cat = 'Supporting Information';
                rows2[1].cspan = 1;
                rows2[1].cat_class = 'gray1';
                rows2[1].scat_class = 'gray1';
                rows2[1].scspan = 1;
                rows2[2].cspan = 1;
                rows2[2].scspan = 1;
                rows2[3].cspan = 2;
                rows2[3].scspan = 2;
                rows2[5].cspan = 2;
                rows2[5].scspan = 2;
                rows2[5].cat = 'Supporting Information';
                rows2[5].scat = '';
                rows2[5].cat_class = 'gray1';
                rows2[5].scat_class = 'gray1';
                rows2[6].scat_class = 'gray1';
                rows2[6].cspan = 0;
                rows2[6].scspan = 0;

                var chart1_bar_ylabels = ['Baseline (2016)', 'Current (2017)'];
                var q6=(rows2[2].baseline/rows2[1].baseline)*100;
                var r6=(rows2[2].current/rows2[1].current)*100;
                var chart1_bar_values = [q6,r6];
//                var chart1_bar_values = [60,80];
                var chart1_bar_ytitle = '';
                var chart1_bar_xtitle = 'Proportion of population (%)';

                this.chart1 = new Chart('canvas1', {
                          type: 'horizontalBar',
                          data:{
                            labels: chart1_bar_ylabels,
                            datasets: [{
                                label: 'Percentage',
                                data: chart1_bar_values,
                                borderWidth: 1,
                                backgroundColor: 'rgb(36,148,104)',
                                datalabels : {
                                  formatter: function(value, context) {
                                      return value + '%';
                                  },
                                  align	: 'end',
                                  anchor : 'end',
                                  display: true,
                                  backgroundColor: function(context) {
                                    return context.dataset.backgroundColor;
                                  },
                                  borderRadius: 4,
                                  color: '#001f3f',
                                  font: {
                                    weight: 'bold'
                                  }
                                }
                            }]
                          },
                          options: {
                //          animation: true,
                          responsive: true,
                //          maintainAspectRatio: false,
                          tooltips: true,
                            plugins: {
                              datalabels: {
                                display: false
                              }
                            },
                            layout: {
                                padding: {
                                    left: 150,
                                    right: 150,
                                    top: 50,
                                    bottom: 50
                                }
                            },
                            title : {
                              display: true,
                              fontSize: 25,
                              text: ['6.1.1 Proportion of population using improved','drinking water sources, 2016 and 2017 (percentage)']
                            },
                            legend: {
                              display: false
                            },
                            scales: {
                              xAxes: [{
                                display: true,
                                ticks: {
                                    beginAtZero:true,
                                    callback: function(value, index, values) {
                                        return value + '%';
                                    },
                                    stepSize: 20
                                },
                                scaleLabel: {
                                    display: true,
                                    labelString: chart1_bar_xtitle
                                }
                              }],
                              yAxes: [{
                //                barThickness:50, both work
                                barPercentage: 0.5,
                                display: true,
                              }],
                            },
                          gridLines: {
                            display: false
                          },
                          }
                        });


                var chart2_bar_ylabels = ['Baseline (2016)', 'Current (2017)'];
                var q7=(rows2[3].baseline/rows2[1].baseline)*100;
                var r7=(rows2[3].current/rows2[1].current)*100;
                var chart2_bar_values = [q7,r7];
                var chart2_bar_ytitle = '';
                var chart2_bar_xtitle = 'Proportion of population (%)';

                this.chart2 = new Chart('canvas2', {
                          type: 'horizontalBar',
                          data:{
                            labels: chart2_bar_ylabels,
                            datasets: [{
                                label: 'Percentage',
                                data: chart2_bar_values,
                                borderWidth: 1,
                                backgroundColor: 'rgb(36,148,104)',
                                datalabels : {
                                  formatter: function(value, context) {
                                      return value + '%';
                                  },
                                  align	: 'end',
                                  anchor : 'end',
                                  display: true,
                                  backgroundColor: function(context) {
                                    return context.dataset.backgroundColor;
                                  },
                                  borderRadius: 4,
                                  color: '#001f3f',
                                  font: {
                                    weight: 'bold'
                                  }
                                }
                            }]
                          },
                          options: {
                          tooltips: true,
                            plugins: {
                              datalabels: {
                                display: false
                              }
                            },
                            layout: {
                                padding: {
                                    left: 150,
                                    right: 150,
                                    top: 50,
                                    bottom: 50
                                }
                            },
                            responsive: true,
                            title : {
                              display: true,
                              fontSize: 25,
                              text: ['6.2.1 Proportion of population using improved','sanitation services, 2016 and 2017 (percentage)']
                            },
                            legend: {
                              display: false
                            },
                            scales: {
                              xAxes: [{
                                display: true,
                                ticks: {
                                    beginAtZero:true,
                                    callback: function(value, index, values) {
                                        return value + '%';
                                    },
                                    stepSize: 20
                                },
                                scaleLabel: {
                                    display: true,
                                    labelString: chart2_bar_xtitle
                                }
                              }],
                              yAxes: [{
                                barPercentage: 0.5,
                //                categoryPercentage: 0.2,
                                display: true,
                              }],
                            },
                          gridLines: {
                            display: false
                          },
                          }
                        });

                var chart3_pie_legend_values = [
                'Water use efficiency of industries',
                'Water use efficiency of irrigated agriculture',
                'Water use efficiency of municipal water supply'];
                var chart3_bar_ytitle = '';
                var chart3_bar_xtitle = '';
                var chart3_pie_values = [50,80,60];


                this.chart3 = new Chart('canvas3', {
                          type: 'pie',
                          data:{
                            labels: chart3_pie_legend_values,
                            datasets: [{
                                datalabels : {
                                  formatter: function(value, context) {
                                      return value + '%';
                                  },
                                  align	: 'end',
                                  anchor : 'end',
                                  display: true,
                                  backgroundColor: function(context) {
                                    return context.dataset.backgroundColor;
                                  },
                                  borderRadius: 4,
                                  color: '#001f3f',
                                  font: {
                                    weight: 'bold'
                                  }
                                },
                                data: chart3_pie_values,
                                backgroundColor: [
                                    'rgba(255, 99, 132, 1)',
                                    'rgba(54, 162, 235, 1)',
                                    'rgba(255, 206, 86, 1)',
                                    'rgba(75, 192, 192, 1)',
                                    'rgba(153, 102, 255, 1)',
                                    'rgba(255, 159, 64, 1)'
                                ],

                            }],
                          },
                          options: {
                            plugins: {
                              datalabels: {
                                display: true
                              }
                            },
                            layout: {
                                padding: {
                                    left: 150,
                                    right: 150,
                                    top: 50,
                                    bottom: 50
                                }
                            },
                            responsive: true,
                            title : {
                              display: true,
                              fontSize: 25,
                              text: 'Change in Water Use Efficiency, 2016 to 2017'
                            },
                            tooltips: {
                              enabled: true,
                              mode: 'single',
                              callbacks: {
                                  label: function(tooltipItems, data) {
                                      return data.labels[tooltipItems.index] +': '+ data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                                  }
                              }
                            },
                            legend: {
                              display: true,
                              position: 'right',
                            },
                          }
                        });

                var chart4_bar_ytitle = 'Aspects of IWRM';
                var chart4_bar_xtitle = 'Degree of implementation (%)';
                var i28=rows2[24].baseline;
                var i29=rows2[25].baseline;
                var i30=rows2[26].baseline;
                var i31=rows2[27].baseline;
                var j28=rows2[24].current;
                var j29=rows2[25].current;
                var j30=rows2[26].current;
                var j31=rows2[27].current;
                var q28='Enabling environment score';
                var q29='Institutions and participation score';
                var q30='Management instruments score';
                var q31='Financing score';
                var chart4_bar_values1 = [i28,i29,i30,i31];
                var chart4_bar_values2 = [j28,j29,j30,j31];
                var chart4_bar_ylabels = [q28,q29,q30,q31];

                this.chart4 = new Chart('canvas4', {
                          type: 'horizontalBar',
                          data:{
                            labels: chart4_bar_ylabels,
                            datasets: [{
                                label: 'Current (2017)',
                                data: chart4_bar_values1,
                                borderWidth: 1,
                                backgroundColor: 'rgb(36,148,104)',
                                datalabels : {
                                  align	: 'end',
                                  anchor : 'end',
                                  display: true,
                                  backgroundColor: function(context) {
                                    return context.dataset.backgroundColor;
                                  },
                                  borderRadius: 4,
                                  color: '#001f3f',
                                  font: {
                                    weight: 'bold'
                                  }
                                }
                            },
                            {
                                label: 'Baseline (2016)',
                                data: chart4_bar_values2,
                                borderWidth: 1,
                                backgroundColor: 'rgb(136,193,164)',
                                datalabels : {
                                  align	: 'end',
                                  anchor : 'end',
                                  display: true,
                                  backgroundColor: function(context) {
                                    return context.dataset.backgroundColor;
                                  },
                                  borderRadius: 4,
                                  color: '#001f3f',
                                  font: {
                                    weight: 'bold'
                                  }
                                }
                            }]
                          },
                          options: {
                          tooltips: true,
                            plugins: {
                              datalabels: {
                                display: false
                              }
                            },
                            layout: {
                                padding: {
                                    left: 50,
                                    right: 50,
                                    top: 50,
                                    bottom: 50
                                }
                            },
                            responsive: true,
                            title : {
                              display: true,
                              fontSize: 25,
                              text: ['Degree of National Integrated Water Resources',
                              'Management (IWRM) implementation, 2017 (percentage)']
                            },
                            legend: {
                              display: true,
                              position: 'right',
                            },
                            scales: {
                              xAxes: [{
                                display: true,
                                ticks: {
                                    beginAtZero:true,
                                    callback: function(value, index, values) {
                                        return value + '%';
                                    },
                                    stepSize: 20,
                                    min:0,
                                    max:100
                                },
                                scaleLabel: {
                                    display: true,
                                    labelString: chart4_bar_xtitle
                                }
                              }],
                              yAxes: [{
                                display: true,
                                scaleLabel: {
                                    display: true,
                                    labelString: chart4_bar_ytitle
                                }
                              }],
                            },
                          gridLines: {
                            display: false
                          },
                          }
                        });

                var chart5_bar_ytitle = '';
                var chart5_bar_xtitle = '';
                var y1 = this.formatLabel(rows2[2].ques,50);
                var y2 = this.formatLabel(rows2[3].ques,50);
                var y3 = this.formatLabel(rows2[4].ques,50);
                var i6=rows2[2].baseline;
                var i7=rows2[3].baseline;
                var i8=rows2[4].baseline;
                var j6=rows2[2].current;
                var j7=rows2[3].current;
                var j8=rows2[4].current;
                var chart5_bar_ylabels = [y1,y2,y3];
                var chart5_bar_values1 = [i6,i7,i8];
                var chart5_bar_values2 = [j6,j7,j8];

                this.chart5 = new Chart('canvas5', {
                          type: 'horizontalBar',
                          data:{
                            labels: chart5_bar_ylabels,
                            datasets: [
                            {
                                label: 'Baseline (2016)',
                                data: chart5_bar_values1,
                                borderWidth: 1,
                                backgroundColor: 'rgb(136,193,164)',
                                datalabels : {
                                  align	: 'end',
                                  anchor : 'end',
                                  display: true,
                                  backgroundColor: function(context) {
                                    return context.dataset.backgroundColor;
                                  },
                                  borderRadius: 4,
                                  color: '#001f3f',
                                  font: {
                                    weight: 'bold'
                                  }
                                }
                            },
                            {
                                label: 'Current (2017)',
                                data: chart5_bar_values2,
                                borderWidth: 1,
                                backgroundColor: 'rgb(36,148,104)',
                                datalabels : {
                                  align	: 'end',
                                  anchor : 'end',
                                  display: true,
                                  backgroundColor: function(context) {
                                    return context.dataset.backgroundColor;
                                  },
                                  borderRadius: 4,
                                  color: '#001f3f',
                                  font: {
                                    weight: 'bold'
                                  }
                                }
                            }]
                          },
                          options: {
                          tooltips: true,
                            plugins: {
                              datalabels: {
                                display: false
                              }
                            },
                            layout: {
                                padding: {
                                    left: 50,
                                    right: 50,
                                    top: 50,
                                    bottom: 50
                                }
                            },
                            responsive: true,
                            title : {
                              display: true,
                              fontSize: 25,
                              text: ['Safely managed drinking water, sanitation and hygiene SDG 6.1 and 6,2']
                            },
                            legend: {
                              display: true,
                              position: 'bottom',
                            },
                            scales: {
                              xAxes: [{
                                display: true,
                                ticks: {
                                    beginAtZero:true,
                                    callback: function(value, index, values) {
                                        return value + '%';
                                    },
                                    stepSize: 20,
                                    min:0,
                                    max:100
                                },
                                scaleLabel: {
                                    display: false,
                                    labelString: 'this label shows, set display true'
                                }
                              }],
                              yAxes: [{
                                display: true,
                              }],
                            },
                          gridLines: {
                            display: false
                          },
                          },
                        });

                rows2.splice(0,1);
                this.rows_final = rows2;
                console.log(rows2);

                //document.getElementById("chart2").style.pageBreakAfter = "always";
              },
              error => {
                this.alertService.error(error);
              });
        },
        error => {
          this.alertService.error(error);
        });
  }

  resourcesBtnClick(){
    this.router.navigateByUrl('/sdg/status')
  }

  getBase64Image(img){

    var canvas = document.createElement("canvas");
    console.log("image");
    canvas.width = img.width;
    canvas.height = img.height;
    var ctx = canvas.getContext("2d");
  //  ctx.rotate(90*Math.PI/180);
  //  ctx.scale(2,2);
    ctx.drawImage(img, 0, 0);
    var dataURL = canvas.toDataURL("image/png");
    return dataURL;
  }

  exportBtnClick(){

    debugger;
    let doc = new jsPDF('landscape');
    for(var i=1;i<6;i++){
     let imageData= this.getBase64Image(document.getElementById('canvas'+i));
     console.log(imageData);
       doc.addImage(imageData, "JPG",0,0);
       if(i<5)
        doc.addPage();
    }
    doc.save('Status Report.pdf');
    }

    formatLabel(str, maxwidth){
      var sections = [];
      var words = str.split(" ");
      var temp = "";

      words.forEach(function(item, index){
          if(temp.length > 0){
              var concat = temp + ' ' + item;
              if(concat.length > maxwidth){
                  sections.push(temp);
                  temp = "";
              }
              else{
                  if(index == (words.length-1)){
                      sections.push(concat);
                      return;
                  }
                  else{
                      temp = concat;
                      return;
                  }
              }
          }
          if(index == (words.length-1)){
              sections.push(item);
              return;
          }
          if(item.length < maxwidth)
              temp = item;
          else
              sections.push(item);
      });
      return sections;
    }
}
