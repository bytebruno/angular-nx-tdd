import { Photo, PhotosFacade } from '@angular-nx-tdd/photos/domain';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { PhotoGridComponent } from '../../components/photo-grid/photo-grid.component';

@Component({
  selector: 'photos-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss'],
  standalone: true,
  imports: [AsyncPipe, NgIf, PhotoGridComponent],
})
export class FavoritesComponent {
  favorites$ = this.photosFacade.favorites$;

  constructor(private photosFacade: PhotosFacade, private router: Router) {}

  openPhotoDetails(photo: any) {
    if (photo === null) return;
    this.router.navigateByUrl(`photo/${photo.id}`);
  }
}
