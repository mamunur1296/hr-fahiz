// portfolio-modal.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Portfolio } from '../portfolio.model';

@Component({
  selector: 'app-portfolio-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './portfolio-modal.html',
})
export class PortfolioModalComponent {
  @Input() portfolio: Portfolio | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Portfolio>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      id: [null],
      title: ['', [Validators.required, Validators.maxLength(200)]],
      category: ['', [Validators.required, Validators.maxLength(100)]],
      subCategory: ['', Validators.maxLength(100)],
      description: ['', Validators.required],
      isFeatured: [false],
      imagePaths: this.fb.array([])
    });
  }

  get visible() { return this.portfolio !== undefined; } // trick to know it's bound
  get isEdit() { return !!this.portfolio?.id; }

  get images() {
    return this.form.get('imagePaths') as FormArray;
  }

  ngOnChanges() {
    if (this.portfolio) {
      this.form.patchValue(this.portfolio);
      while (this.images.length) this.images.removeAt(0);
      this.portfolio.imagePaths?.forEach(url => this.images.push(this.fb.control(url)));
    } else {
      this.form.reset({ isFeatured: false });
      this.images.clear();
    }
  }

  addImage() {
    this.images.push(this.fb.control(''));
  }

  removeImage(index: number) {
    this.images.removeAt(index);
  }

  submit() {
    if (this.form.invalid) return;
    this.save.emit(this.form.getRawValue());
  }
}