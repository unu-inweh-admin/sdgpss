import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as $ from 'jquery';

@Component({
  selector: 'app-resource-quest',
  templateUrl: './resource-quest.component.html',
  styleUrls: ['./resource-quest.component.css']
})
export class ResourceQuestComponent implements OnInit {
  
  searchText: string = '';
  
  // Demo data for targets and indicators
  targets = [
    {
      id: '6.1',
      name: 'By 2030, achieve universal and equitable access to safe and affordable drinking water for all',
      year: '2015',
      indicators: [
        {
          id: '6.1.1',
          name: 'Proportion of population using safely managed drinking water services'
        }
      ]
    },
    {
      id: '6.2',
      name: 'By 2030, achieve access to adequate and equitable sanitation and hygiene for all',
      year: '2015',
      indicators: [
        {
          id: '6.2.1',
          name: 'Proportion of population using safely managed sanitation services'
        }
      ]
    },
    {
      id: '6.3',
      name: 'By 2030, improve water quality by reducing pollution, eliminating dumping and minimizing release of hazardous chemicals',
      year: '2015',
      indicators: [
        {
          id: '6.3.1',
          name: 'Proportion of wastewater safely treated'
        },
        {
          id: '6.3.2',
          name: 'Proportion of bodies of water with good ambient water quality'
        }
      ]
    },
    {
      id: '6.4',
      name: 'By 2030, substantially increase water-use efficiency across all sectors',
      year: '2015',
      indicators: [
        {
          id: '6.4.1',
          name: 'Change in water-use efficiency over time'
        },
        {
          id: '6.4.2',
          name: 'Level of water stress: freshwater withdrawal as a proportion of available freshwater resources'
        }
      ]
    },
    {
      id: '6.5',
      name: 'By 2030, implement integrated water resources management at all levels',
      year: '2015',
      indicators: [
        {
          id: '6.5.1',
          name: 'Degree of integrated water resources management implementation'
        },
        {
          id: '6.5.2',
          name: 'Proportion of transboundary basin area with an operational arrangement for water cooperation'
        }
      ]
    },
    {
      id: '6.6',
      name: 'By 2020, protect and restore water-related ecosystems',
      year: '2015',
      indicators: [
        {
          id: '6.6.1',
          name: 'Change in the extent of water-related ecosystems over time'
        }
      ]
    }
  ];

  filteredTargets = [...this.targets];
  
  constructor(private router: Router) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active");
    $(".resource-click").addClass("header_active");
  }

  searchResources() {
    if (!this.searchText || this.searchText.trim() === '') {
      this.filteredTargets = [...this.targets];
      return;
    }

    const searchLower = this.searchText.toLowerCase();
    const results = [];
    
    for (const target of this.targets) {
      const targetMatches = target.name.toLowerCase().includes(searchLower) || 
                           target.id.toLowerCase().includes(searchLower);
      
      const matchingIndicators = target.indicators.filter(indicator =>
        indicator.name.toLowerCase().includes(searchLower) ||
        indicator.id.toLowerCase().includes(searchLower)
      );

      if (targetMatches || matchingIndicators.length > 0) {
        results.push({
          ...target,
          indicators: matchingIndicators.length > 0 ? matchingIndicators : target.indicators
        });
      }
    }
    
    this.filteredTargets = results;
  }

  clearSearch() {
    this.searchText = '';
    this.filteredTargets = [...this.targets];
  }
}
