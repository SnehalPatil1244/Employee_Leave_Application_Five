import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Employee_Leave_Application_Five';
  @ViewChild('EmpForm') EmpForm !: NgForm
  FormValue !: string
  ToValue !: string

  onempsubmit(){
    if(this.EmpForm.invalid){
      return this.EmpForm.control.markAllAsTouched()
    }
    console.log(this.EmpForm.value);
    this.EmpForm.reset()
    

  }
}
