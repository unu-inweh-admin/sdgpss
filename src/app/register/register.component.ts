import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertService, UserService } from '../_services/index';
import { Observable } from 'rxjs/Observable';

@Component({
    moduleId: module.id.toString(),
    templateUrl: 'register.component.html',
    styleUrls: ['./register.component.css']
})

export class RegisterComponent {
    model: any = {};
    loading = false;
    teams$: Observable<Object[]>;
    teamlist: Array<Object>=[];
    rolelist: Array<Object>=[];

    constructor(
        private router: Router,
        private userService: UserService,
        private alertService: AlertService) { }

    ngOnInit() {
      this.rolelist = [{id:1,name:'National Team Member'},{id:2,name:'Generic User'}];
      this.teams$ = this.userService.getTeams();
      this.teams$
      .subscribe(
          data => {
          this.teamlist = data;
          });
    }

    register() {
    console.log(this.model);
    debugger;
        this.loading = true;
        if(this.model.role == 2)
        delete this.model.team;
        this.userService.create(this.model)
            .subscribe(
                data => {
                    console.log(this.model);
                    this.alertService.success('Registration successful', true);
                    this.router.navigate(['/login']);
                },
                error => {
                    if (error.error['username']){
                        this.alertService.error(error.error['username'][0]);
                    }
                    else{
                        this.alertService.error('Something went wrong, please try again.');
                    }
                    this.loading = false;
                });
    }
}
