import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { BookModalComponent } from './book-modal/book-modal.component';

import { register } from 'swiper/element/bundle';
import { ActivatedRoute } from '@angular/router';
import { place } from '../../places.model';
import { PlacesServices } from '../../places';
import { SwiperOptions } from 'swiper/types';
import { Offer } from '../../offers/offers.model';
import { AuthService } from 'src/app/auth/auth';

register();

@Component({
  selector: 'app-place-detail',
  templateUrl: './place-detail.page.html',
  styleUrls: ['./place-detail.page.scss'],
  standalone: false,
})
export class PlaceDetailPage implements OnInit {
  //@ts-expect-error
  selectedPlace: Offer;
  config: SwiperOptions = {
    slidesPerView: 1,
    spaceBetween: 10,
    pagination: { clickable: true }, // enable dots
  };
  constructor(
    private _modalCtrl: ModalController,
    private _activatedRouter: ActivatedRoute,
    private _placesService: PlacesServices,
    private authService: AuthService
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this._activatedRouter.paramMap.subscribe((param) => {
      const placeId = param.get('placeId');
      //@ts-expect-error
      this.selectedPlace = this._placesService
        .getTargetPlace(placeId as string)
        .subscribe((offerData) => {
          console.log('offer', offerData);
          //@ts-expect-error
          this.selectedPlace = { ...offerData, offerId: placeId };
        });
    });
  }

  canBook(offerOwnerId: string | number) {
    return offerOwnerId !== this.authService.getUserId();
  }

  async onBookPlace() {
    const modalEl = await this._modalCtrl.create({
      component: BookModalComponent,
      componentProps: { selectedPlace: this.selectedPlace },
    });
    await modalEl.present();

    const modalResults = await modalEl.onDidDismiss();
    console.log('modalResults', modalResults);
  }
}
