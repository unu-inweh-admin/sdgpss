import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { SDGComponent } from '../_models/index';

@Injectable()
export class SDGComponentService {
    constructor(private http: HttpClient) { }

    getAll() {
        return this.http.get<SDGComponent[]>('http://www.huresys.com:8000/pss_app/component/');
    }

    // getById(id: number) {
    //     return this.http.get('/api/users/' + id);
    // }

    // create(user: User) {
    //     return this.http.post('http://www.huresys.com:8000/auth/users/create/', user);
    // }

    // update(user: User) {
    //     return this.http.put('/api/users/' + user.id, user);
    // }

    // delete(id: number) {
    //     return this.http.delete('/api/users/' + id);
    // }
}