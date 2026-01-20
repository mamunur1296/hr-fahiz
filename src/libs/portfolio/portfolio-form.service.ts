import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Portfolio } from './portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioFormService {
  constructor(private fb: FormBuilder) {}

  createForm(portfolio?: Portfolio): FormGroup {
    return this.fb.group({
      id: [portfolio?.id || null],
      category: [portfolio?.category || '', [Validators.required, Validators.maxLength(100)]],
      subCategory: [portfolio?.subCategory || '', [Validators.maxLength(100)]],
      title: [portfolio?.title || '', [Validators.required, Validators.maxLength(200)]],
      description: [portfolio?.description || '', [Validators.required]],
      isFeatured: [portfolio?.isFeatured || false],
      imagePaths: this.fb.array(portfolio?.imagePaths || [])
    });
  }

  getImageArray(form: FormGroup): FormArray {
    return form.get('imagePaths') as FormArray;
  }
}
