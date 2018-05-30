import { NgModule }      from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule }    from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

// used to create fake backend
import { fakeBackendProvider } from './_helpers/index';

import { AppComponent }  from './app.component';
import { routing }  from './app.routing';

import { AlertComponent } from './_directives/index';
import { AuthGuard } from './_guards/index';
import { JwtInterceptor } from './_helpers/index';
import { AlertService, AuthenticationService, UserService } from './_services/index';
import { HomeComponent } from './home/index';
import { LoginComponent } from './login/index';
import { RegisterComponent } from './register/index';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { IntroductionComponent } from './introduction/introduction.component';
import { OverviewComponent } from './introduction/overview/overview.component';
import { SummaryComponent } from './introduction/summary/summary.component';
import { HeaderComponent } from './header/header.component';
import { ResourceElementComponent } from './introduction/resource-element/resource-element.component';
import { QuestionnaireElementComponent } from './introduction/resource-element/questionnaire-element/questionnaire-element.component';
import { DataElementComponent } from './introduction/resource-element/data-element/data-element.component';
import { ReportingComponent } from './introduction/resource-element/reporting/reporting.component';
    
@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
        HttpClientModule,
        routing,
        BrowserAnimationsModule,
    
    ],
    declarations: [
        AppComponent,
        AlertComponent,
        HomeComponent,
        LoginComponent,
        RegisterComponent,
        IntroductionComponent,
        OverviewComponent,
        SummaryComponent,
        HeaderComponent,
        ResourceElementComponent,
        QuestionnaireElementComponent,
        DataElementComponent,
        ReportingComponent
    ],
    providers: [
        AuthGuard,
        AlertService,
        AuthenticationService,
        UserService,
        {
            provide: HTTP_INTERCEPTORS,
            useClass: JwtInterceptor,
            multi: true
        },

        // provider used to create fake backend
        fakeBackendProvider
    ],
    bootstrap: [AppComponent]
})

export class AppModule { }