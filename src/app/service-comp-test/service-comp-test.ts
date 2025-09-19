import { inject,Component, Inject,OnInit } from '@angular/core';
import { MyService } from '../my-service';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';


@Component({
  selector: 'app-service-comp-test',
  imports: [UpperCasePipe,CurrencyPipe,DatePipe],
  templateUrl: './service-comp-test.html',
  styleUrl: './service-comp-test.css'
})
export class ServiceCompTest {
  // private myService: Inject(MyService);
  constructor(private myService: MyService) {this.name = this.myService.getName();}
  name1:string = 'lowercase'
  name:string = 'ServiceCompTest';
  // ngOnInit(): void{
  //   this.name = this.myService.getName();
  // }
}
