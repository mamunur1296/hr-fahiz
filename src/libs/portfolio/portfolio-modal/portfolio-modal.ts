import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../portfolio.model';
import { PortfolioApiService } from '../portfolio-api.service';
import { PortfolioStateService } from '../portfolio-state.service';

@Component({
  standalone: true,
  selector: 'app-portfolio-modal',
  templateUrl: './portfolio-modal.html',
  imports: [FormsModule, CommonModule]
})
export class PortfolioModalComponent implements OnChanges {
  @Input() editData?: Portfolio;
  @Output() close = new EventEmitter<void>();

  api = inject(PortfolioApiService);
  state = inject(PortfolioStateService);

  model = {
    id: '',
    category: '',
    subCategory: '',
    title: '',
    description: '',
    isFeatured: false,
    imagePaths: [] as string[]
  };

  ngOnChanges(changes: SimpleChanges) {
    if (changes['editData']) {
      this.model = this.editData
        ? { ...this.editData, imagePaths: [...this.editData.imagePaths] }
        : {
            id: '',
            category: '',
            subCategory: '',
            title: '',
            description: '',
            isFeatured: false,
            imagePaths: []
          };
    }
  }

  // ADD new images
  addImage(event: any) {
    const files: FileList = event.target.files;
    for (let i = 0; i < files.length; i++) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.model.imagePaths.push(e.target.result);
      };
      reader.readAsDataURL(files[i]);
    }
    event.target.value = ''; // reset input
  }

  // REMOVE image
  removeImage(index: number) {
    this.model.imagePaths.splice(index, 1);
  }

  save() {
    if (this.editData) {
      this.api.update(this.editData.id, this.model).subscribe(() => {
        this.state.update({ ...this.model });
        this.close.emit();
      });
    } else {
      this.api.create(this.model).subscribe((id) => {
        this.state.add({ ...this.model, id });
        this.close.emit();
      });
    }
  }
}
