import { location } from '../location.model';

export interface Offer {
  id: number;
  offerTitle: string;
  offerDescription: string;
  offerlocation: location;
  offerImages: string[];
  offerPrice: number | string;
  offerOwnerId: number | string;
  isBooked?: boolean;
  offerId?: string | number;
  rating?: number;
}
