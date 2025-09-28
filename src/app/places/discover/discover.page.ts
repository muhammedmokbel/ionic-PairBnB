import { Component, OnInit } from '@angular/core';
import { PlacesServices } from '../places';
import { place } from '../places.model';
import { NavController } from '@ionic/angular';
import { Offer } from '../offers/offers.model';

@Component({
  selector: 'app-discover',
  templateUrl: './discover.page.html',
  styleUrls: ['./discover.page.scss'],
  standalone: false,
})
export class DiscoverPage implements OnInit {
  places: Offer[] = [];
  isLoading: boolean = false;

  placesType: 'all' | 'bookable' = 'all';
  constructor(
    private _PlacesServices: PlacesServices,
    private navCtrl: NavController
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this._PlacesServices.getPlaces().subscribe((places) => {
      this.places = places;
      this.isLoading = false;
    });
  }

  routeToTrend(offerId: number | string | undefined) {
    this.navCtrl.navigateForward(`/places/tabs/discover/${offerId}`);
  }
  filterPlaces(event: CustomEvent) {
    if (event.detail.value === 'all') {
      this.isLoading = true;
      this._PlacesServices.getPlaces().subscribe((places) => {
        console.log('placesplaces', places);
        this.places = places;
        this.isLoading = false;
      });
    } else {
      this.isLoading = true;
      this._PlacesServices.getPlaces('bookable').subscribe((places) => {
        console.log('placesplaces', places);
        this.places = places;
        this.isLoading = false;
      });
    }
  }
}
