import { Injectable } from '@angular/core';
import { place } from './places.model';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map, Observable, switchMap } from 'rxjs';
import { Book } from './book.model';

@Injectable({
  providedIn: 'root',
})
export class PlacesServices {
  constructor(private httpClient: HttpClient) {}
  private _places: place[] = [
    {
      id: 1,
      title: 'Cozy Downtown Apartment',
      description:
        'A warm 1-bedroom apartment with natural lighting, close to shops and public transport.',
      imageUrl:
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800',
        'https://images.unsplash.com/photo-1560448070-11e7d0d4b7f7?w=800',
        'https://images.unsplash.com/photo-1580584122835-9f706b6e2223?w=800',
      ],
      price: 1200,
      bookable: false,
      rating: 4.2,
    },
    {
      id: 2,
      title: 'Beachfront Villa',
      description:
        'Elegant villa with private pool and direct sea view, perfect for family vacations.',
      imageUrl:
        'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800',
        'https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=800',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      ],
      price: 3500,
      bookable: true,
      rating: 4.8,
    },
    {
      id: 3,
      title: 'Mountain Cabin Retreat',
      description:
        'Wooden 2-bedroom cabin surrounded by pine trees, a peaceful escape from the city.',
      imageUrl:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800',
      ],
      price: 900,
      bookable: true,
      rating: 4.6,
    },
    {
      id: 4,
      title: 'Luxury Penthouse',
      description:
        'Modern penthouse with floor-to-ceiling windows and breathtaking city skyline views.',
      imageUrl:
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
        'https://images.unsplash.com/photo-1560448204-30d5ec4c0db6?w=800',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      ],
      price: 5000,
      bookable: true,
      rating: 4.9,
    },
    {
      id: 5,
      title: 'Suburban Family Home',
      description:
        'Comfortable home with a garden and garage in a quiet, family-friendly neighborhood.',
      imageUrl:
        'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800',
      ],
      price: 1800,
      bookable: false,
      rating: 4.0,
    },
    {
      id: 6,
      title: 'Modern Studio Loft',
      description:
        'Stylish loft with industrial charm, open-plan living space, and high ceilings.',
      imageUrl:
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800',
        'https://images.unsplash.com/photo-1542317854-5bf58f8e216c?w=800',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
      ],
      price: 1000,
      bookable: true,
      rating: 4.3,
    },
    {
      id: 7,
      title: 'Country Farmhouse',
      description:
        'Traditional farmhouse with rustic interiors and open countryside views.',
      imageUrl:
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        'https://images.unsplash.com/photo-1505691723518-36a7f2f1a1f9?w=800',
        'https://images.unsplash.com/photo-1580584122835-9f706b6e2223?w=800',
      ],
      price: 750,
      bookable: true,
      rating: 3.9,
    },
    {
      id: 8,
      title: 'City Center Condo',
      description:
        'Modern condo near business hubs, restaurants, and nightlife spots.',
      imageUrl:
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
        'https://images.unsplash.com/photo-1580584122835-9f706b6e2223?w=800',
        'https://images.unsplash.com/photo-1560448204-30d5ec4c0db6?w=800',
      ],
      price: 2200,
      bookable: true,
      rating: 4.5,
    },
    {
      id: 9,
      title: 'Lakeview Cottage',
      description:
        'Cozy lakeside cottage with a wooden deck, perfect for morning coffee with a view.',
      imageUrl:
        'https://images.unsplash.com/photo-1505691723518-36a7f2f1a1f9?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1505691723518-36a7f2f1a1f9?w=800',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
      ],
      price: 1100,
      bookable: false,
      rating: 4.1,
    },
    {
      id: 10,
      title: 'Student Housing Room',
      description:
        'Affordable private room in a shared apartment, utilities included.',
      imageUrl:
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
      imageUrls: [
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
        'https://images.unsplash.com/photo-1580584122835-9f706b6e2223?w=800',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
      ],
      price: 500,
      bookable: true,
      rating: 3.8,
    },
    // ... continue adding ratings for the remaining items similarly
  ];

  getPlaces(offerType?: 'all' | 'bookable'): Observable<any> {
    return this.httpClient
      .get(
        `${environment.firebaseConfig.databaseURL}/offers.json${
          offerType === 'bookable' ? '?orderBy="isBooked"&equalTo=false' : ''
        }`
      )
      .pipe(
        map((offers) => {
          const newOffers = [];
          if (offers)
            for (let offerKey of Object.keys(offers)) {
              //@ts-expect-error
              newOffers.push({ ...offers[offerKey], offerId: offerKey });
            }
          return newOffers;
        })
      );
  }
  getTargetPlace(offerId: string | number) {
    return this.httpClient.get(
      `${environment.firebaseConfig.databaseURL}/offers/${offerId}.json`
    );
  }
  bookPlace(bookData: Book) {
    return this.httpClient.post(
      `${environment.firebaseConfig.databaseURL}/bookings.json`,
      bookData
    );
  }
  updateOffer(offerId: string) {
    return this.httpClient.patch(
      `${environment.firebaseConfig.databaseURL}/offers/${offerId}.json`,
      { isBooked: true }
    );
  }
}
