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
    this.result.dailyForecast()
      .subscribe(res => {
        console.log(res)
        console.log('in res');
        let temp_max = res['list'].map(res => res.main.temp_max);
        let temp_min = res['list'].map(res => res.main.temp_min);
        let alldates = res['list'].map(res => res.dt)

        let weatherDates = []
        alldates.forEach((res) => {

            this.chart = new Chart('canvas', {
              type: 'bar',
              data: {
                labels: weatherDates,
                datasets: [
                  { 
                    data: temp_max,
                    borderColor: "#3cba9f",
                    fill: false
                  },
                  { 
                    data: temp_min,
                    borderColor: "#ffcc00",
                    fill: false
                  },
                ]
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
                    display: true
                  }],
                }
              }
            });   
            let jsdate = new Date(res * 1000)
            weatherDates.push(jsdate.toLocaleTimeString('en', { year: 'numeric', month: 'short', day: 'numeric' }))
        })
      })

  }

    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-resource')
    }    
}
