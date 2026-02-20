import { Component, OnInit } from '@angular/core';
import { NavItem } from './../../nav-item';
import { DynamicScriptLoaderService } from './../../services/dynamic-script-loader-service.service';
import { Configuration } from '../../../app.constants';
import { AppConfigService } from '../../../app-config.service';
import { AuthService, Login, SysMod, SystemUniversity } from './../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css'],
  providers: [DynamicScriptLoaderService]
})
export class SideNavComponent implements OnInit {
  item: any = [];
  child: any = [];
  widthSide: string = "255px";
  navItemsDashboard: NavItem[];
  templist: any;
  routlink: any;
  navItems: NavItem[];
  navItemsExaminer: NavItem[];

  /*  navItemsExaminer: NavItem[] = 
   [
     {
       displayName: 'Examiner',
       iconName: 'fa fa-Examiner',
       route: '/examiner',
       children: [
         {
           displayName: 'Dashboard',
           iconName: 'fa fa-Examiner',
           route: '/examiner/examinerdashboard',
           children: [],
         },
         {
           displayName: 'On Screen Evaluation',
           iconName: 'fa fa-Examiner',
           route: '/examiner/onscreenevaluation',
           children: [],
         },
         {
           displayName: 'Change Password',
           iconName: 'fa fa-Examiner',
           route: '/examiner/changepassword',
           children: [],
         },
       ],
     },
     
     
   ]; */
  /*  navItems: NavItem[] = [
     {
       displayName: 'Master',
       iconName: 'fa fa-table',
       route: 'master',
       children: [
       {           
           displayName: 'Examination Master',
           iconName: 'fa fa-table',
           route: '/master/coursemaster',
           children: [],
       },
       {           
         displayName: 'Subject Master',
         iconName: 'fa fa-table',
         route: '/master/subjectmaster',
         children: [],
       },
        
       ],
     },
     {
       displayName: 'Admin Portal',
       iconName: 'fa fa-user',
       route: 'adminportal',
       children: [
         {
           displayName: 'Admin Dashboard',
           iconName: 'fa fa-user',
           route: '/adminportal/admindashboard',
           children: []
         },
         {
           displayName: 'Evaluation Instance',
           iconName: 'fa fa-user',
           route: '/adminportal/evaluationinstance',
           children: []
         },
         {
           displayName: 'Evaluation Instance Configuration',
           iconName: 'fa fa-user',
           route: '/adminportal/evaluationinstanceconfiguration',
           children: []
         },
         {
           displayName: 'Question Paper Set Configuration',
           iconName: 'fa fa-user',
           route: '/adminportal/questionpapersetconfiguration',
           children: []
         },
         {
           displayName: 'Examiner Configuration',
           iconName: 'fa fa-user',
           route: '/adminportal/examinerconfiguration',
           children: []
         },
         {
           displayName: 'Answer Sheet Data Import',
           iconName: 'fa fa-user',
           route: '/adminportal/answersheetdataimport',
           children: []
         },
         {
           displayName: 'Examiner Allocation to Questions',
           iconName: 'fa fa-user',
           route: '/adminportal/examinerallocationtoquestions',
           children: []
         },
         {
           displayName: 'Answer Sheet Allocation to Examiner',
           iconName: 'fa fa-user',
           route: '/adminportal/answersheetallocationtoexaminer',
           children: []
         },
         {
           displayName: 'Answer Sheet Allocation Detail',
           iconName: 'fa fa-user',
           route: '/adminportal/answersheetallocationdetail',
           children: []
         },
         {
           displayName: 'Evaluation Closure',
           iconName: 'fa fa-user',
           route: '/adminportal/evaluationclosure',
           children: []
         },
         {
           displayName: 'Marks Export',
           iconName: 'fa fa-user',
           route: '/adminportal/marksexport',
           children: []
         },             
       ],
     },
     {
       displayName: 'System Adminstration',
       iconName: 'fa fa-users',
       route: 'systemadministration',
       children: [
         {
           displayName: 'User Group ',
           iconName: 'fa fa-users',
           route: '/systemadministration/usergroup',
           children: []
         },
         {
           displayName: 'User ',
           iconName: 'fa fa-users',
           route: '/systemadministration/user',
           children: []
         },
         {
           displayName: 'User Previleges ',
           iconName: 'fa fa-users',
           route: '/systemadministration/privilege',
           children: []
         },
        ]
     },
   ]; */


  constructor(
    private dynamicScriptLoader: DynamicScriptLoaderService,
    private router: Router,
    public AuthService: AuthService,
    public Configuration: Configuration,
    public appConfigService: AppConfigService
  ) { }

  public logoPath: string = "";
  public dashboardshow: boolean = true;
  SysModuleList: any;

  ngOnInit() {

    debugger
    this.logoPath = this.appConfigService.LogoPath;
    this.navItems = JSON.parse(localStorage.getItem('authorizationData')).UserRights;
    console.log("navitems:", this.navItems);
    this.SysModuleList = this.navItems;
    this.navItemsDashboard = this.navItems;
    this.loadScripts();
    this.dashboardshow = true;

    if (this.Configuration.LoginId != "admin@gmail.com") {
      if (this.Configuration.systemModuleList.length > 0) {
        // this.navItems = this.Configuration.systemModuleList;
        this.navItems = JSON.parse(localStorage.getItem('authorizationData'));
        console.log("navitems:", this.navItems);
        this.SysModuleList = this.navItems;
        this.navItemsDashboard = this.navItems;
      }
    }
    else {
      if (this.Configuration.systemModuleList.length > 0) {
        this.navItemsExaminer = this.Configuration.systemModuleList;
        this.navItems = this.navItemsExaminer;
      }
    }
    this.navItemsDashboard = this.navItems;
  }

  private loadScripts() {
    // You can load multiple scripts by just providing the key as argument into load method of the service
    this.dynamicScriptLoader.load('js1', 'js2').then(data => {
      this.dynamicScriptLoader.load('js3', 'js4', 'js5').then(data => {
        this.dynamicScriptLoader.load('js6').then(data => {
          this.dynamicScriptLoader.load('js7', 'js8', 'js9', 'js10', 'js11', 'js12',).then(data => {
            this.dynamicScriptLoader.load('js13', 'js14',).then(data => {
              this.dynamicScriptLoader.load('js15', 'js16').then(data => {
                this.dynamicScriptLoader.load('js17', 'js18').then(data => {
                  this.dynamicScriptLoader.load('js19', 'js20').then(data => {
                    // this.dynamicScriptLoader.load('js21','js22').then(data => {
                    this.dynamicScriptLoader.load('js23').then(data => {
                      this.dynamicScriptLoader.load('js24', 'js25', 'js26', 'js27', 'js28').then(data => {
                      }).catch(error => console.log(error));
                    }).catch(error => console.log(error));
                    // }).catch(error => console.log(error));
                  }).catch(error => console.log(error));
                }).catch(error => console.log(error));
              }).catch(error => console.log(error));
            }).catch(error => console.log(error));
          }).catch(error => console.log(error));
        }).catch(error => console.log(error));
      }).catch(error => console.log(error));
    }).catch(error => console.log(error));
  }

  onClick(e) {
    // debugger;

    this.Configuration.CurrentForm = e.SysProgName;
    this.dashboardshow = false;

    this.routlink = '/' + e.GridFormToOpen;

    this.router.navigate([this.routlink]);
  }

  moduleClick(item) {
    // debugger;
    if (this.widthSide == "40px") {
      this.widthSide = "255px";
    } else {
      this.widthSide = "40px";
    }
    this.templist = [];
    for (let n = 0; n < this.navItems.length; ++n) {
      if (this.navItems[n].SysSubModID == item.SysSubModID) {
        this.templist = this.navItems[n];
      }
    }
    this.navItemsDashboard = [];
    this.navItemsDashboard.push(this.templist);
    this.dashboardshow = true;
  }

  toggleBtn() {
    // debugger;
    if (this.widthSide == "40px") {
      this.widthSide = "255px";
    } else {
      this.widthSide = "40px";
    }
  }

  OpenDashboard() {
    this.navItemsDashboard = [];
    this.navItemsDashboard = this.navItems;
    this.dashboardshow = true;
  }

  logOut() {
    this.AuthService.loggedIn = false;
  }
}