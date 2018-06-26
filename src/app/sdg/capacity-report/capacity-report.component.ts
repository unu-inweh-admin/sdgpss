import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import { ResultService } from '../../_services/index';

@Component({
  selector: 'app-capacity-report',
  templateUrl: './capacity-report.component.html',
  styleUrls: ['./capacity-report.component.css']
})
export class CapacityReportComponent implements OnInit {

  chart = []; // This will hold our chart info

  constructor(private router: Router,private result: ResultService) { }

  ngOnInit() {

    this.result.getAll()
      .subscribe(res => {
        var quest_type = '';
        var quest_type_array = [];
        var sum_type: number = 0;
        var sum_type_array = [];
        var count = 1;
        for(var i = 0; i< res.length; i++){
          if(res[i]['question_category_type'] == 'Priority needs' && res[i]['question_type'] != quest_type){
            quest_type = res[i]['question_type']
            quest_type_array.push(quest_type)
            sum_type = ((sum_type/count)/4) * 100;
            sum_type_array.push(sum_type)
            sum_type = 0
            sum_type = res[i]['value_weight']
            count = 1;
          }else if(res[i]['question_category_type'] == 'Priority needs' && res[i]['question_type'] == quest_type){
            count = count + 1;
            sum_type = sum_type + res[i]['value_weight'];
          }
          else{
            
          }
        }
        sum_type = ((sum_type/count)/4) * 100;
        sum_type_array.push(sum_type)
        this.chart = new Chart('canvas', {
          type: 'bar',
          data:{
        labels: quest_type_array,
        datasets: [{
            label: '# of Votes',
            data: sum_type_array.splice(1),
            borderWidth: 1
        }]
    },
          options: {
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true
              }],
              yAxes: [{
                display: true,
                ticks: {
                    beginAtZero:true
                }                
              }],
            }
          }
        });        
      });
    //this.result.dailyForecast()
      //.subscribe(res => {
        //console.log(res);
        //console.log('in res');
      //})
  }

    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-resource')
    }    
}
