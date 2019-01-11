import { Component, OnInit } from '@angular/core';
import { User } from '../_models/index';
import { AlertService, UserService } from '../_services/index';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
	model: any = {};
    currentUser: User;
    rolelist: Array<Object>=[];
    users: User[] = [];
    loading = false;

	constructor(private userService: UserService, private router: Router, private alertService: AlertService) {
		this.userService.getById(JSON.parse(localStorage.getItem('currentUserId')).id)
	    .subscribe(
	        data => {
	            console.log('data recieved from userService.getById')
	            console.log(data)
//	            this.model.username = data["username"]
	            this.model.first_name = data["first_name"]
	            this.model.last_name = data["last_name"]
//	            this.model.email = data["email"]
	            this.model.organization = data["organization"]
//	            this.model.team = data["team"]
	            this.model.role = data["role"]
	            this.model.id = data["id"]
//	            this.model.password = data["password"]

	        },
	        error => {
/*	            this.alertService.error(error);
	            this.loading = false;*/
	    });

		console.log("localStorage.getItem('currentUserId')")
		console.log(localStorage.getItem('currentUserId'))
	}
	ngOnInit() {
		this.rolelist = [{id:3,name:'Data Entry Operator'},{id:2,name:'Data Viewer'}];
	}

    update() {
    	this.loading = true;
      console.log('this.model sent in update');
      console.log(this.model);
      this.userService.update(this.model)
          .subscribe(
              data => {
//              debugger;
                  console.log('data recieved from userService.update')
                  console.log(this.model);
                  this.alertService.success('Successfully Updated User', true);
                  this.router.navigate(['/home']);
              },
              error => {
                  this.alertService.error(JSON.stringify(error.error));
                  this.loading = false;
              });

    }

}
