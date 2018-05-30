import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './home/index';
import { LoginComponent } from './login/index';
import { RegisterComponent } from './register/index';
import { AuthGuard } from './_guards/index';
import { IntroductionComponent } from './introduction/introduction.component';
import { OverviewComponent } from './overview/overview.component';
import { SummaryComponent } from './summary/summary.component';
import { ResourceElementComponent } from './resource-element/resource-element.component';
import { QuestionnaireElementComponent } from './questionnaire-element/questionnaire-element.component';
import { DataElementComponent } from './data-element/data-element.component';
import { ReportingComponent } from './reporting/reporting.component';

const appRoutes: Routes = [
    { path: '', component: HomeComponent, canActivate: [AuthGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'introduction', component: IntroductionComponent },
    { path: 'overview', component: OverviewComponent },
    { path: 'summary', component: SummaryComponent },
    { path: 'resource', component: ResourceElementComponent },
    { path: 'questionnaire', component: QuestionnaireElementComponent },
    { path: 'data', component: DataElementComponent },
    { path: 'reporting', component: ReportingComponent },

    // otherwise redirect to home
    { path: '**', redirectTo: '' }
];

export const routing = RouterModule.forRoot(appRoutes);