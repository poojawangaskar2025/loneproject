import { state } from '@angular/animations';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { COUNTRIES_DATA } from 'src/app/shared/const/countries.data';
import { Icountry } from 'src/app/shared/models/country.interface';
import { CustomValidators } from 'src/app/shared/validators/custom-validators';

@Component({
  selector: 'app-loan-form',
  templateUrl: './loan-form.component.html',
  styleUrls: ['./loan-form.component.scss'],
  encapsulation: ViewEncapsulation.Emulated
})
export class LoanFormComponent implements OnInit {


  CountriesArr : Array<Icountry>= COUNTRIES_DATA;
personalDetailsForm!:FormGroup;
DocumentUPloadForm!:FormGroup;
addressDetailForm!:FormGroup;

  constructor(
    private fb:FormBuilder
  ) { 
    this.personalDetailsForm=this.fb.group({
      name:[null,[Validators.required]],
      email:[null,[Validators.required]],
      phone:[null,[Validators.required,CustomValidators.phoneNumberValidator()]],
      dob:[null,[Validators.required,CustomValidators.dateOfBirthValidator()]],
      gender:[null,[Validators.required]],
      maritalstatus:['',[Validators.required]],



    })
    this.DocumentUPloadForm=this.fb.group({
      pan:[null,[Validators.required, CustomValidators.panCardValidator()]],
      adhar:[null,[Validators.required,CustomValidators.adharCardValidator()]]
    })
    this.addressDetailForm=this.fb.group({
      permanentAddress:this.fb.group({
        addressline1:[null,[Validators.required]],
        addressline2:[null,[Validators.required]],
         city:[null,[Validators.required]],
        state:[null,[Validators.required]],
        pincode:[null,[Validators.required]],
        country:[null,[Validators.required]],



      }),
      currentAddress: this.fb.group({
        addressline1:[null,[Validators.required]],
        addressline2:[null,[Validators.required]],
         city:[null,[Validators.required]],
        state:[null,[Validators.required]],
        pincode:[null,[Validators.required]],
        country:[null,[Validators.required]],


      })
    })
  }

  ngOnInit(): void { }
onSubmit(){
  console.log(this.personalDetailsForm);
}

}

