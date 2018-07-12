import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import { environment } from '../../environments/environment';

var URL = environment.url_django;

@Injectable()
export class AuthenticationService {
    constructor(private http: HttpClient) { }

  loginGetId(username: string, password: string) {
    let headers = new HttpHeaders({
        'Authorization': 'Basic ' +  btoa(username+':'+password)
    });
    return this.http.get(URL+'auth/me/', {
      headers: headers
    })
    .map(user => {
        localStorage.setItem('currentUserId', JSON.stringify(user));
    });
  }

    login(username: string, password: string) {
        return this.http.post<any>(URL+'auth/token/create/', { username: username, password: password })
            .map(user => {
                console.log(user);
                // login successful if there's a jwt token in the response
                if (user && user.auth_token) {
                    // store user details and jwt token in local storage to keep user logged in between page refreshes
                    localStorage.setItem('currentUser', JSON.stringify(user));
                }

                return user;
            });
    }



    forgetPass(email: string) {
        return this.http.post<any>(URL+'auth/password/reset/', { email: email })
            .map(data => {
                console.log(data);
                return data;
            });
    }

    confirmPass(uid: string, token: string, new_password: string, re_new_password: string) {
        return this.http.post<any>(URL+'auth/password/reset/confirm/',
        { uid: uid, token: token, new_password: new_password, re_new_password: re_new_password })
            .map(data => {
                console.log(data);
                return data;
            });
    }

    logout() {
        // remove user from local storage to log user out
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentUserId');
    }
}
