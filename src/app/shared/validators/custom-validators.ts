import { AbstractControl, ValidationErrors, Validator, ValidatorFn } from "@angular/forms";
import * as moment from "moment";

export class CustomValidators{
    //phone number validator
    // static phoneNumberValdator(control:AbstractControl):ValidationErrors|null{
    //     const val=control.value as string;
    //     if(!val){
    //         return null
    //     }
    //     const regex=/^[6-9]\d{9}$/
    //     let isValid=regex.test(val)
    //     if(isValid){
    //         return null
    //     }else{
    //         return{
    //             inValidPhoneNumber:'10 digit and starts with 6,7,8,9'
    //         }
    //     }
    // }
    
    static phoneNumberValidator():ValidatorFn{
       return(control:AbstractControl):ValidationErrors|null=>{
        const val=control.value as string
        if(!val){
           return null
        }
     const regex=/^[6-9]\d{9}$/
       let isValid=regex.test(val)
         if(isValid){
             return null
     }else{
           return{
              inValidPhoneNumber:'10 digit and starts with 6,7,8,9'
          }
    }
     }

    }
    static dateOfBirthValidator() : ValidatorFn{
       return (control:AbstractControl):ValidationErrors | null=>{
            const val = control.value;
            console.log(val);
            let dob=moment(val,'yyyy-MM-DD')
            //console.log(dob) ;

            
            const today=moment()
        //     console.log(today);
        //               const diff=today.diff(dob,"hours")
        //   const diff=today.diff(dob,"days")
        //   const diff=today.diff(dob,"months")


          const diff=today.diff(dob,"years")
         //console.log(diff);
         if(diff>=21){
            return null
       }else{
        return{
            invalidValidDateOfBirth:`you must be at least 21 years old`
        }
       }

        }
    }
    static panCardValidator():ValidatorFn{
        return(control:AbstractControl):ValidationErrors|null=>{
            let val =control.value as string
            if(!val){
                return null
            }
            const regex=/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
            let isValid=regex.test(val)
            if(isValid){
                return null
            }else{
                return{
                  invalidPanCard:`Invalid Pan Number(AAAAA1111Z)`
                }
            }
        }
    }
static adharCardValidator():ValidatorFn{
    return(control:AbstractControl):ValidationErrors|null=>{
      let val=control.value as string;
      if(!val){
        return null
      }
        const regex=/^\d{12}$/
        return regex.test(val)? null:{invalidAdharNumber:'Invalid Adhar Number(12 digit)'
        
      }
    }
}
}