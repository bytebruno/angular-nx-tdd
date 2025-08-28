import { Photo } from '@angular-nx-tdd/photos/domain';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PhotoCardComponent } from '../photo-card/photo-card.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'photos-photo-grid',
  templateUrl: './photo-grid.component.html',
  styleUrls: ['./photo-grid.component.scss'],
  standalone: true,
  imports: [PhotoCardComponent, NgFor],
})
export class PhotoGridComponent {
  @Input() photos: Photo[] | null = null;
  @Output() clickEventEmitter = new EventEmitter<Photo | null>();

  trackById(_: number, photo: Photo): string {
    return photo.id;
  }

  cardClicked(photo: Photo | null) {
    this.clickEventEmitter.emit(photo);
  }
}
