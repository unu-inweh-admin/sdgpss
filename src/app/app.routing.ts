import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './home/index';
import { LoginComponent } from './login/index';
import { RegisterComponent } from './register/index';
import { AuthGuard } from './_guards/index';
import { IntroductionComponent } from './introduction/introduction.component';
import { OverviewComponent } from './introduction/overview/overview.component';
import { SummaryComponent } from './introduction/summary/summary.component';
import { ResourceElementComponent } from './introduction/resource-element/resource-element.component';
import { QuestionnaireElementComponent } from './introduction/resource-element/questionnaire-element/questionnaire-element.component';
import { DataElementComponent } from './introduction/resource-element/data-element/data-element.component';
import { ReportingComponent } from './introduction/resource-element/reporting/reporting.component';

const appRoutes: Routes = [
    { path: '', component: HomeComponent, canActivate: [AuthGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'introduction', component: IntroductionComponent,
    children: [
    { path: 'overview', component: OverviewComponent },
    { path: 'summary', component: SummaryComponent },
    { path: 'resource', component: ResourceElementComponent,
    children: [
        { path: 'questionnaire', component: QuestionnaireElementComponent },
        { path: 'data', component: DataElementComponent },
        { path: 'reporting', component: ReportingComponent }
    ]},
    ]},
    // otherwise redirect to home
    { path: '**', redirectTo: '' }
];

export const routing = RouterModule.forRoot(appRoutes);