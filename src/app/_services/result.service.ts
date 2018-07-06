import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Result, ResultData } from '../_models/index';

var URL = 'http://127.0.0.1:8000/';
// var URL = 'http://46.101.93.149:8000/';


@Injectable()
export class ResultService {
    constructor(private http: HttpClient) { }

    getAll(component_id: Number) {
        let user: any ;
        if (localStorage.getItem('currentUserId')) {
            user = JSON.parse(localStorage.getItem('currentUserId'));
        }
        let params = new HttpParams();
        params = params.append('component', String(component_id));
        params = params.append('user', user.id);
        return this.http.get<Result[]>(URL+'pss_app/result/', {params: params});
    }

    getResultData() {
        let user: any ;
        if (localStorage.getItem('currentUserId')) {
            user = JSON.parse(localStorage.getItem('currentUserId'));
        }
        return this.http.get<ResultData[]>(URL+'pss_app/results/'+user.id+'/');
    }

    // getById(id: number) {
    //     return this.http.get('/api/users/' + id);
    // }

    create(selections: any) {
        return this.http.post(URL+'pss_app/result/', selections);
    }

    // update(user: User) {
    //     return this.http.put('/api/users/' + user.id, user);
    // }

    // delete(id: number) {
    //     return this.http.delete('/api/users/' + id);
    // }
}
