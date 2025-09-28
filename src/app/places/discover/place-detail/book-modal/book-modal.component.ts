import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonicModule,
  LoadingController,
  ModalController,
  NavController,
  ToastController,
} from '@ionic/angular';
import { AuthService } from 'src/app/auth/auth';
import { Offer } from 'src/app/places/offers/offers.model';
import { PlacesServices } from 'src/app/places/places';
import { place } from 'src/app/places/places.model';

@Component({
  selector: 'app-book-modal',
  templateUrl: './book-modal.component.html',
  styleUrls: ['./book-modal.component.scss'],

  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
})
export class BookModalComponent implements OnInit {
  //@ts-expect-error
  form: FormGroup;
  //@ts-expect-error
  @Input() selectedPlace: Offer;
  //@ts-expect-error
  today: string;
  constructor(
    private modalCtrl: ModalController,
    private _loadCtrl: LoadingController,
    private placesService: PlacesServices,
    private toastCtrl: ToastController,
    private authService: AuthService,
    private navCtrl: NavController
  ) {}

  ngOnInit() {
    const now = new Date();
    this.today = now.toISOString().split('T')[0]; // format "YYYY-MM-DD"
    this.form = new FormGroup({
      firstName: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required, Validators.minLength(4)],
      }),
      lastName: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required, Validators.minLength(4)],
      }),
      guests: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required],
      }),
      checkIn: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required],
      }),
      checkOut: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required],
      }),
    });
  }

  onClose() {
    this.modalCtrl.dismiss(null, 'cancel');
  }
  async onBook() {
    if (this.form.invalid) return;
    const loadEl = await this._loadCtrl.create({ message: 'booking... 🌟' });
    await loadEl.present();

    this.placesService
      .bookPlace({
        firstName: this.form.value.firstName,
        lastName: this.form.value.lastName,
        guests: this.form.value.guests,
        dateCheckIn: this.form.value.checkIn,
        dateCheckOut: this.form.value.checkOut,
        bookerId: this.authService.getUserId(),
        offerId: this.selectedPlace.offerId as string,
      })
      .subscribe(async () => {
        this.placesService
          .updateOffer(this.selectedPlace.offerId as string)
          .subscribe(async () => {
            await loadEl.dismiss();
            const toastEl = await this.toastCtrl.create({
              message: 'booked!',
              color: 'success',
              duration: 1500,
            });
            await toastEl.present();
            this.modalCtrl.dismiss();
            this.navCtrl.navigateBack('/places/tabs/discover');
          });
      });
  }
}
