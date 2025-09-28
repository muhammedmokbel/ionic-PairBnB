import { Component, OnInit } from '@angular/core';
import { OffersService } from './offers-service';
import { Offer } from './offers.model';

@Component({
  selector: 'app-offers',
  templateUrl: './offers.page.html',
  styleUrls: ['./offers.page.scss'],
  standalone: false,
})
export class OffersPage implements OnInit {
  loadedOffers: Offer[] = [];
  isLoading: boolean = false;
  constructor(private _offerService: OffersService) {}

  ngOnInit() {
    this.isLoading = true;
    this._offerService.getOffers().subscribe((myOffers) => {
      this.isLoading = false;
      for (let offerKey of Object.keys(myOffers)) {
        this.loadedOffers.push({ ...myOffers[offerKey], offerId: offerKey });
      }
    });
  }
  ionViewWillEnter() {}
}
