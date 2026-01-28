import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-basic-page',
  imports: [
    JsonPipe,
    ReactiveFormsModule
  ],
  templateUrl: './basic-page.html',
})
export class BasicPage {

  //inyecto un formBuilder, viene de ReactiveFormsModule y se importa
  private formBuilder = inject(FormBuilder);
  formUtils = FormUtils

  myForm : FormGroup = this.formBuilder.group({
    name: ['', 
      /** Validadores síncronos: string o [] */
      [Validators.required, Validators.minLength(3)]
      , 
      /** Valiadores asíncronos: string o [] */
    ],
    price: [0, [Validators.required, Validators.min(1)]],
    inStorage: [0, [Validators.required, Validators.min(0)]],
  })

  //Defino el formluario
  /**
   * DE IGUAL FORMA EL SEGUNDO ARGUMENTO SON VALIDADORES SINCRONOS EL TERCERO SON ASÍNCRONOS
   */
  myForm2 = new FormGroup({
    name: new FormControl('', [], []),
    price: new FormControl(0),
    inStorage: new FormControl(0),
  })

  // getFieldError(fieldName: string) : string | null {
  //   if(!this.myForm.controls[fieldName]) return null
    
  //   const errors = this.myForm.controls[fieldName].errors ?? {};

  //   for( const key of Object.keys(errors)) {
  //     switch(key) {
  //       case 'required':
  //         return 'Campo requerido.'
        
  //       case 'minlength':
  //         return `Mínimo de ${errors['minlength'].requiredLength} caracteres`
  //       case 'min':
  //         return `Valor mínimo de ${errors['min'].min}`

  //     }
  //   }
  //   return null
  // }

  onSave() {
    if(this.myForm.invalid) {
      this.myForm.markAllAsTouched(); //Marca como tocados todos los inputs
      return
    }
    console.log(this.myForm.value
    )
    this.myForm.reset()
  }

}
