import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {
  ActionSheetController,
  ModalController,
  ToastController,
} from '@ionic/angular';
import { MapModelComponent } from '../../map-model/map-model.component';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs';
import { location } from 'src/app/places/location.model';

import { Geolocation } from '@capacitor/geolocation';

@Component({
  selector: 'app-location-picker',
  templateUrl: './location-picker.component.html',
  styleUrls: ['./location-picker.component.scss'],
  standalone: false,
})
export class LocationPickerComponent implements OnInit {
  selectedLocationUrl: string = '';
  addressText: string = '';
  @Output() onPickedLocation: EventEmitter<any> = new EventEmitter(false);
  constructor(
    private modalCtrl: ModalController,
    private httpClient: HttpClient,
    private actionSheetCtrl: ActionSheetController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async openMap() {
    const actionSheetEl = await this.actionSheetCtrl.create({
      header: 'Select location method:  ',
      buttons: [
        {
          text: 'Use GPS',
          handler: () => {
            this.getGPS();
          },
          role: 'selected',
        },
        {
          text: 'Pick on map',
          handler: () => {
            this.pickOnMap();
          },
          role: 'selected',
        },
        { text: 'Cancel', role: 'cancel' },
      ],
    });
    await actionSheetEl.present();
    await actionSheetEl.onDidDismiss();
  }

  private async getGPS() {
    try {
      const position = await Geolocation.getCurrentPosition();
      console.log('position : ', position);
      this.getAddress(
        position?.coords?.latitude,
        position?.coords?.longitude
      ).subscribe((address) => {
        const imageUrl = this.getStaticImage(
          position?.coords?.latitude,
          position?.coords?.longitude,
          14
        );
        this.addressText = address;
        this.selectedLocationUrl = imageUrl;
        const locationData: location = {
          lat: position?.coords?.latitude,
          lng: position?.coords?.longitude,
          address: address,
          locationImageUrl: imageUrl,
        };
        this.onPickedLocation.emit(locationData);
      });
    } catch (err) {
      const toastEl = await this.toastCtrl.create({
        message: 'Could not fetch your current location!',
        duration: 1500,
        color: 'danger',
      });
      await toastEl.present();
    }
  }

  private async pickOnMap() {
    const modalEl = await this.modalCtrl.create({
      component: MapModelComponent,
    });

    await modalEl.present();
    const modalData = await modalEl.onDidDismiss();
    this.getAddress(modalData?.data?.lat, modalData?.data?.lng).subscribe(
      (address) => {
        const imageUrl = this.getStaticImage(
          modalData?.data?.lat,
          modalData?.data?.lng,
          14
        );
        this.addressText = address;
        this.selectedLocationUrl = imageUrl;
        const locationData: location = {
          lat: modalData?.data?.lat,
          lng: modalData?.data?.lng,
          address: address,
          locationImageUrl: imageUrl,
        };
        this.onPickedLocation.emit(locationData);
      }
    );
  }

  private getAddress(lat: number, lng: number) {
    return this.httpClient
      .get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${environment.mapAPIkey}`
      )
      .pipe(
        map((geocode) => {
          //@ts-expect-error
          if (!geocode || !geocode?.results || geocode?.results?.length === 0) {
            return null;
          }

          //@ts-expect-error
          return geocode?.results?.[0]?.formatted_address;
        })
      );
  }

  private getStaticImage(lat: number, lng: number, zoom: number) {
    return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=${zoom}&size=500x500
&markers=color:red%7Clabel:place%7C${lat},${lng}&key=${environment.mapAPIkey}`;
  }
}
