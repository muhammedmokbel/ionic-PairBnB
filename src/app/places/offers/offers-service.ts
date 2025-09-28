import { Injectable } from '@angular/core';
import { Offer } from './offers.model';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/auth/auth';

@Injectable({
  providedIn: 'root',
})
export class OffersService {
  constructor(
    private httpClient: HttpClient,
    private authService: AuthService
  ) {}
  private _offers: Offer[] = [];

  getOffers(): Observable<any> {
    return this.httpClient.get(
      `${
        environment.firebaseConfig.databaseURL
      }/offers.json?orderBy="offerOwnerId"&equalTo="${this.authService.getUserId()}"`
    );
  }
  storeNewOffer(data: Offer): Observable<any> {
    return this.httpClient.post(
      `${environment.firebaseConfig.databaseURL}/offers.json`,
      data
    );
  }
}
