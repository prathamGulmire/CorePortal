import { Component, OnInit } from '@angular/core';
import { AuthService } from './shared/services/auth.service';
import { RouterModule, Router, NavigationExtras, ActivatedRoute } from '@angular/router';
import { DynamicScriptLoaderService } from './shared/services/dynamic-script-loader-service.service';
import { Configuration } from './app.constants';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [AuthService, DynamicScriptLoaderService]
})
export class AppComponent implements OnInit {
  title = 'EdelTechProject';
  constructor(
    private authService: AuthService,
    private router: Router,
    private dynamicScriptLoader: DynamicScriptLoaderService,
    private Configuration: Configuration
  ) { }

  ngOnInit(): void {
    // if(this.isAuthorized()) {
    //   this.router.navigate(['/dashboard']);
    // }
  }

  isAuthorized() {
    
    // return this.authService.isLoggedIn;
    return sessionStorage.getItem('loggedIn') == 'yes';
  }
  
  private loadScripts() {
    this.dynamicScriptLoader.load('js1', 'js2', 'js3', 'js4', 'js5').then(data => {
      this.dynamicScriptLoader.load('js15', 'js16').then(data => {
      }).catch(error => console.log(error));
    }).catch(error => console.log(error));
  }
}