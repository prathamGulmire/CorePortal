import { Injectable, Inject } from '@angular/core';
import { DataAccessService } from '../../shared/services/dataaccess.service';
/* import { APP_BASE_HREF } from '@angular/common'; 
 */interface Scripts {
  name: string;
  src: string;
}
export class Menu {
}
declare var document: any;
@Injectable()
export class DynamicScriptLoaderService {

  private scripts: any = {};

  constructor(private dataService: DataAccessService/* ,@Inject(APP_BASE_HREF) private baseHref:string */) {
    const ScriptStore: Scripts[] = [
      { name: 'js1', src: './../../../assets/js/jquery-3.1.1.min.js' },
      { name: 'js2', src: './../../../assets/js/popper.min.js' },
      { name: 'js3', src: './../../../assets/js/bootstrap.js' },
      { name: 'js4', src: './../../../assets/js/plugins/metisMenu/jquery.metisMenu.js' },
      { name: 'js5', src: './../../../assets/js/plugins/slimscroll/jquery.slimscroll.min.js' },
      { name: 'js6', src: './../../../assets/js/plugins/flot/jquery.flot.js' },
      { name: 'js7', src: './../../../assets/js/plugins/flot/jquery.flot.tooltip.min.js' },
      { name: 'js8', src: './../../../assets/js/plugins/flot/jquery.flot.spline.js' },
      { name: 'js9', src: './../../../assets/js/plugins/flot/jquery.flot.resize.js' },
      { name: 'js10', src: './../../../assets/js/plugins/flot/jquery.flot.pie.js' },
      { name: 'js11', src: './../../../assets/js/plugins/flot/jquery.flot.symbol.js' },
      { name: 'js12', src: './../../../assets/js/plugins/flot/jquery.flot.time.js' },
      { name: 'js13', src: './../../../assets/js/plugins/peity/jquery.peity.min.js' },
      { name: 'js14', src: './../../../assets/js/demo/peity-demo.js' },
      { name: 'js15', src: './../../../assets/js/inspinia.js' },
      { name: 'js16', src: './../../../assets/js/plugins/pace/pace.min.js' },
      { name: 'js17', src: './../../../assets/js/plugins/jquery-ui/jquery-ui.min.js' },
      { name: 'js18', src: './../../../assets/js/plugins/jvectormap/jquery-jvectormap-2.0.2.min.js' },
      { name: 'js19', src: './../../../assets/js/plugins/jvectormap/jquery-jvectormap-world-mill-en.js' },
      { name: 'js20', src: './../../../assets/js/plugins/easypiechart/jquery.easypiechart.js' },
      { name: 'js21', src: './../../../assets/js/plugins/sparkline/jquery.sparkline.min.js' },
      { name: 'js22', src: './../../../assets/js/demo/sparkline-demo.js' },
      { name: 'js23', src: './../../../assets/js/plugins/dataTables/datatables.min.js' },
      { name: 'js24', src: './../../../assets/js/plugins/dataTables/dataTables.bootstrap4.min.js' },
      { name: 'js25', src: './../../../assets/js/plugins/datapicker/bootstrap-datepicker.js' },
      { name: 'js26', src: './../../../assets/js/plugins/iCheck/icheck.min.js' },
      { name: 'js27', src: './../../../assets/js/plugins/validate/jquery.validate.min.js' },
      { name: 'js28', src: './../../../assets/js/plugins/select2/select2.full.min.js' }

    ];
    ScriptStore.forEach((script: any) => {
      this.scripts[script.name] = {
        loaded: false,
        src: script.src
      };
    });
  }

  load(...scripts: string[]) {
    const promises: any[] = [];
    scripts.forEach((script) => promises.push(this.loadScript(script)));
    return Promise.all(promises);
  }

  loadScript(name: string) {
    return new Promise((resolve, reject) => {
      if (!this.scripts[name].loaded) {
        //load script
        let script = document.createElement('script');
        script.type = 'text/javascript';
        script.src = this.scripts[name].src;
        if (script.readyState) {  //IE
          script.onreadystatechange = () => {
            if (script.readyState === "loaded" || script.readyState === "complete") {
              script.onreadystatechange = null;
              this.scripts[name].loaded = true;
              resolve({ script: name, loaded: true, status: 'Loaded' });
            }
          };
        } else {  //Others
          script.onload = () => {
            this.scripts[name].loaded = true;
            resolve({ script: name, loaded: true, status: 'Loaded' });
          };
        }
        script.onerror = (error: any) => resolve({ script: name, loaded: false, status: 'Loaded' });
        document.getElementsByTagName('head')[0].appendChild(script);
      } else {
        resolve({ script: name, loaded: true, status: 'Already Loaded' });
      }
    });
  }

  public GetUserMenus() {
    debugger
    this.dataService.setControllerName = '/Menu/';
    this.dataService.setMethodName = 'GetUserMenus'; // setting method name from API controller.
    return this.dataService.getAllWithToken<Menu[]>()
  }
  public getuserProfile() {
    debugger
    this.dataService.setControllerName = '/user/';
    this.dataService.setMethodName = 'getuserProfile'; // setting method name from API controller.
    return this.dataService.getAllWithToken<Menu[]>()
  }
}