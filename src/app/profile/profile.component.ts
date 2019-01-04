import { Component, OnInit } from '@angular/core';
import { User } from '../_models/index';
import { UserService } from '../_services/index';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
	model: any = {};
    currentUser: User;
    users: User[] = [];

	constructor(private userService: UserService, private router: Router) {
	    this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
	}
	ngOnInit() {
	}

    update() {
    	console.log(this.users)
        console.log(this.model)
/*        this.userService.create(this.model)
            .subscribe(
                data => {
                    console.log(this.model);
                    this.alertService.success('Registration successful', true);
                    this.router.navigate(['/login']);
                },
                error => {
                    this.alertService.error(JSON.stringify(error.error));
                    this.loading = false;
                });
*/
    }


}
