import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Result, ResultData } from '../_models/index';

import { environment } from '../../environments/environment';

var URL = environment.url_django;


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

    getResultData(component_id: Number) {
        let user: any ;
        if (localStorage.getItem('currentUserId')) {
            user = JSON.parse(localStorage.getItem('currentUserId'));
        }
        let params = new HttpParams();
        params = params.append('component', String(component_id));
        params = params.append('user', user.id);
        return this.http.get<ResultData[]>(URL+'pss_app/result1/', {params: params});
    }

    // getById(id: number) {
    //     return this.http.get('/api/users/' + id);
    // }

    create(obj: any) {
        return this.http.post(URL+'pss_app/result/', obj);
    }

    // update(user: User) {
    //     return this.http.put('/api/users/' + user.id, user);
    // }

    // delete(id: number) {
    //     return this.http.delete('/api/users/' + id);
    // }
}
