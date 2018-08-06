import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './home/index';
import { LoginComponent } from './login/index';
import { RegisterComponent } from './register/index';
import { AuthGuard } from './_guards/index';
import { IntroductionComponent } from './introduction/introduction.component';
import { IntroHomeComponent } from './introduction/intro-home/intro-home.component';
import { OverviewComponent } from './introduction/overview/overview.component';
import { SummaryComponent } from './introduction/summary/summary.component';
import { FourElementComponent } from './introduction/four-element/four-element.component';
import { ResourceElementComponent } from './introduction/four-element/resource-element/resource-element.component';
import { QuestionnaireElementComponent } from './introduction/four-element/questionnaire-element/questionnaire-element.component';
import { DataElementComponent } from './introduction/four-element/data-element/data-element.component';
import { ReportingComponent } from './introduction/four-element/reporting/reporting.component';
import { SdgHomeComponent } from './sdg/sdg-home/sdg-home.component';
import { AdminComponent } from './admin/admin.component';
import { CapacityResourceComponent } from './sdg/capacity-resource/capacity-resource.component';
import { SdgComponent } from './sdg/sdg.component';
import { CapacityQuestComponent } from './sdg/capacity-quest/capacity-quest.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ConfirmPasswordComponent } from './confirm-password/confirm-password.component';
import { StatusComponent } from './sdg/status/status.component';
import { FinanceComponent } from './sdg/finance/finance.component';
import { GenderComponent } from './sdg/gender/gender.component';
import { PolicyComponent } from './sdg/policy/policy.component';
import { ResilienceComponent } from './sdg/resilience/resilience.component';
import { CapacityDataComponent } from './sdg/capacity-data/capacity-data.component';
import { CapacityReportComponent } from './sdg/capacity-report/capacity-report.component';
import { FinanceQuestComponent } from './sdg/finance-quest/finance-quest.component';
import { FinanceDataComponent } from './sdg/finance-data/finance-data.component';
import { FinanceReportComponent } from './sdg/finance-report/finance-report.component';
import { PolicyQuestComponent } from './sdg/policy-quest/policy-quest.component';
import { PolicyDataComponent } from './sdg/policy-data/policy-data.component';
import { PolicyReportComponent } from './sdg/policy-report/policy-report.component';
import { GenderQuestComponent } from './sdg/gender-quest/gender-quest.component';
import { GenderDataComponent } from './sdg/gender-data/gender-data.component';
import { GenderReportComponent } from './sdg/gender-report/gender-report.component';
import { ResilienceDataComponent } from './sdg/resilience-data/resilience-data.component';
import { ResilienceQuestComponent } from './sdg/resilience-quest/resilience-quest.component';
import { ResilienceReportComponent } from './sdg/resilience-report/resilience-report.component';
import { TransparencyComponent } from './sdg/transparency/transparency.component';
import { TransparencyQuestComponent } from './sdg/transparency-quest/transparency-quest.component';
import { TransparencyDataComponent } from './sdg/transparency-data/transparency-data.component';
import { TransparencyReportComponent } from './sdg/transparency-report/transparency-report.component';
import { StatusReportComponent } from './sdg/status-report/status-report.component';
import { StatusDataComponent } from './sdg/status-data/status-data.component';
import { StatusQuestComponent } from './sdg/status-quest/status-quest.component';
import { ViewSummaryComponent } from './view-summary/view-summary.component';

const appRoutes: Routes = [
    { path: 'admin', component: AdminComponent },
    { path: '', component: HomeComponent, canActivate: [AuthGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'forgot-pass', component: ForgotPasswordComponent },
    { path: 'password/reset/confirm/:uid/:token', component: ConfirmPasswordComponent },
    { path: 'introduction', component: IntroductionComponent, canActivate: [AuthGuard],
    children: [
        { path: 'intro-home', component: IntroHomeComponent , canActivate: [AuthGuard] },
        { path: 'overview', component: OverviewComponent, canActivate: [AuthGuard] },
        { path: 'summary', component: SummaryComponent, canActivate: [AuthGuard] },
        { path: 'four-element', component: FourElementComponent,
        children: [
            { path: 'resource', component: ResourceElementComponent },
            { path: 'questionnaire', component: QuestionnaireElementComponent },
            { path: 'data', component: DataElementComponent },
            { path: 'reporting', component: ReportingComponent }
        ]},
    ]},
    { path: 'sdg', component: SdgComponent, canActivate: [AuthGuard],
    children: [
        { path: 'sdg-home', component: SdgHomeComponent },
        { path: 'capacity-quest', component: CapacityQuestComponent },
        { path: 'capacity-resource', component: CapacityResourceComponent },
        { path: 'status', component: StatusComponent },
        { path: 'finance', component: FinanceComponent },
        { path: 'gender', component: GenderComponent },
        { path: 'policy', component: PolicyComponent },
        { path: 'resilience', component: ResilienceComponent },
        { path: 'capacity-data', component: CapacityDataComponent },
        { path: 'capacity-report', component: CapacityReportComponent },
        { path: 'finance-quest', component: FinanceQuestComponent },
        { path: 'finance-data', component: FinanceDataComponent },
        { path: 'finance-report', component: FinanceReportComponent },
        { path: 'policy-quest', component: PolicyQuestComponent },
        { path: 'policy-data', component: PolicyDataComponent },
        { path: 'policy-report', component: PolicyReportComponent },
        { path: 'gender-quest', component: GenderQuestComponent },
        { path: 'gender-data', component: GenderDataComponent },
        { path: 'gender-report', component: GenderReportComponent },
        { path: 'resilience-quest', component: ResilienceQuestComponent },
        { path: 'resilience-data', component: ResilienceDataComponent },
        { path: 'resilience-report', component: ResilienceReportComponent },
        { path: 'transparency', component: TransparencyComponent },
        { path: 'transparency-quest', component: TransparencyQuestComponent },
        { path: 'transparency-data', component: TransparencyDataComponent },
        { path: 'transparency-report', component: TransparencyReportComponent },
        { path: 'status-quest', component: StatusQuestComponent },
        { path: 'status-data', component: StatusDataComponent },
        { path: 'status-report', component: StatusReportComponent },
    ]},
    { path: 'view-summary', component: ViewSummaryComponent },

    // otherwise redirect to home
    { path: '**', redirectTo: '' }
];

export const routing = RouterModule.forRoot(appRoutes);
