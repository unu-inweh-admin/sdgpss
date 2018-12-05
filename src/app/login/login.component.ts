import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertService, AuthenticationService } from '../_services/index';
import { environment } from '../../environments/environment';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})

export class LoginComponent implements OnInit {
    model: any = {};
    loading = false;
    returnUrl: string;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private authenticationService: AuthenticationService,
        private alertService: AlertService) { }

    ngOnInit() {
        // reset login status
        this.authenticationService.logout();

        // get return url from route parameters or default to '/'
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
    }

    login() {
        this.loading = true;
        this.authenticationService.login(this.model.username, this.model.password)
            .subscribe(
                data => {
                if (this.model.username == 'admin'){
                    this.router.navigateByUrl('/admin');
                }
                if (this.model.username == 'translator'){
                    environment.testmode = true;
                    this.router.navigate([this.returnUrl]);
                }
                else{
                    this.router.navigate([this.returnUrl]);
                }

                },
                error => {
                    this.alertService.error(JSON.stringify(error.error));
                    this.loading = false;
                });
        this.authenticationService.loginGetId(this.model.username, this.model.password)
            .subscribe(
                data => {

                },
                error => {
                    this.alertService.error(error);
                    this.loading = false;
                });
    }

    register() {
      this.router.navigateByUrl('/register');
    }
}
