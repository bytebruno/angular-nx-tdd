import { Component, OnDestroy, OnInit } from '@angular/core';
import { Photo, PhotosFacade } from '@angular-nx-tdd/photos/domain';
import { Subject, takeUntil } from 'rxjs';
import { AsyncPipe, NgIf } from '@angular/common';
import { PhotoGridComponent } from '../../components/photo-grid/photo-grid.component';
import { SpinnerComponent } from '@angular-nx-tdd/shared/ui-common';
import { ScrollTrackerComponent } from '@angular-nx-tdd/shared/util-ui';

@Component({
  selector: 'photos-photos',
  templateUrl: './photos.component.html',
  standalone: true,
  imports: [
    AsyncPipe,
    NgIf,
    PhotoGridComponent,
    SpinnerComponent,
    ScrollTrackerComponent,
  ],
})
export class PhotosComponent implements OnInit, OnDestroy {
  private componentDestroyed$ = new Subject<void>();
  photosList$ = this.photosFacade.photosList$;
  loaded$ = this.photosFacade.loaded$;
  currentPage$ = this.photosFacade.currentPage$;

  loaded = false;

  constructor(private photosFacade: PhotosFacade) {}

  ngOnInit(): void {
    this.initializeComponent();
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next();
    this.componentDestroyed$.complete();
  }

  initializeComponent(): void {
    this.loaded$
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe((loaded) => (this.loaded = loaded));

    this.currentPage$
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe((currentPage) => {
        if (currentPage === 1) {
          this.load();
        }
      });
  }

  load(): void {
    this.photosFacade.load();
  }

  onScroll(): void {
    if (!this.loaded) return;
    this.photosFacade.load();
  }

  saveAsFavorite(photo: any): void {
    if (photo === null) return;
    this.photosFacade.saveAsFavorite(photo);
  }
}
