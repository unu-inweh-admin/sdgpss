import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { SDGComponent } from '../_models/index';

var URL = 'http://127.0.0.1:8000/';
//var URL = 'http://46.101.93.149:8000/';

@Injectable()
export class SDGComponentService {
    constructor(private http: HttpClient) { }
    
    getAll() {
        return this.http.get<SDGComponent[]>(URL+'pss_app/component/');
    }

    getAllCapacity() {
        return this.http.get<SDGComponent[]>(URL+'pss_app/component/1/');
    }

    getAllFinance() {
        return this.http.get<SDGComponent[]>(URL+'pss_app/component/2/');
    }

    // getById(id: number) {
    //     return this.http.get('/api/users/' + id);
    // }

    // create(selections: any[]) {
    //     return this.http.post(URL+'pss_app/result/', selections);
    // }

    // update(user: User) {
    //     return this.http.put('/api/users/' + user.id, user);
    // }

    // delete(id: number) {
    //     return this.http.delete('/api/users/' + id);
    // }
}
