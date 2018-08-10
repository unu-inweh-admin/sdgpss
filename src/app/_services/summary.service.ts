import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { SDGComponent } from '../_models/index';

import { environment } from '../../environments/environment';

var URL = environment.url_django;

@Injectable()
export class SummaryService {
    constructor(private http: HttpClient) { }

    getAll() {
        return this.http.get<SDGComponent>(URL+'pss_app/team-summary-headings/');
    }
}
