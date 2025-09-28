import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { location } from '../../location.model';
import { pickedImage } from '../../imagePicker.model';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { OffersService } from '../offers-service';
import {
  LoadingController,
  NavController,
  ToastController,
} from '@ionic/angular';
import { AuthService } from 'src/app/auth/auth';

@Component({
  selector: 'app-new-offer',
  templateUrl: './new-offer.page.html',
  styleUrls: ['./new-offer.page.scss'],
  standalone: false,
})
export class NewOfferPage implements OnInit {
  //@ts-expect-error
  form: FormGroup;
  minDate: string = new Date().toISOString();
  downloadUrls: string[] = []; // store Firebase URLs
  constructor(
    private offerService: OffersService,
    private loadCtrl: LoadingController,
    private toastCtrl: ToastController,
    private authService: AuthService,
    private navCtrl: NavController
  ) {}

  ngOnInit() {
    this.form = new FormGroup({
      title: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required, Validators.minLength(3)],
      }),
      description: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required, Validators.maxLength(180)],
      }),
      price: new FormControl(null, {
        updateOn: 'change',
        validators: [Validators.required, Validators.min(1)],
      }),
      // dateFrom: new FormControl(null, {
      //   updateOn: 'change',
      //   validators: [Validators.required],
      // }),
      // dateTo: new FormControl(null, {
      //   updateOn: 'change',
      //   validators: [Validators.required],
      // }),
      location: new FormControl(null, {
        validators: [Validators.required],
      }),
      imagePicked: new FormControl(null, { validators: [Validators.required] }),
    });
  }

  onPickedLocation(locationData: location) {
    console.log('locationData', locationData);
    this.form.patchValue({ location: locationData });
  }

  async onPickedImage(imageList: pickedImage[]) {
    this.form.patchValue({ imagePicked: imageList });
  }

  // Convert webPath/URI to Blob
  private async convertUriToBlob(uri: string): Promise<Blob> {
    const response = await fetch(uri);
    const blob = await response.blob();
    return blob;
  }

  // Upload all images to Firebase
  async uploadAll(photos: pickedImage[]) {
    const storage = getStorage();

    for (const photo of photos) {
      try {
        const blob = await this.convertUriToBlob(photo.imageUrl);

        const fileRef = ref(
          storage,
          `photos/photo_${Date.now()}_${Math.random()
            .toString(36)
            .slice(2)}.jpg`
        );
        await uploadBytes(fileRef, blob);

        const url = await getDownloadURL(fileRef);
        this.downloadUrls.push(url);

        console.log('✅ Uploaded:', url);
      } catch (err) {
        console.error('❌ Upload failed for');
      }
    }
  }

  async onCreateOffer() {
    if (this.form.invalid) return;

    const loadEl = await this.loadCtrl.create({
      message: 'creating new offer...🤟',
    });
    await loadEl.present();
    // upload images to storage
    await this.uploadAll(this.form.value.imagePicked);

    console.log('download', this.downloadUrls);

    this.offerService
      .storeNewOffer({
        //@ts-expect-error
        id: null,
        offerTitle: this.form?.value?.title,
        offerDescription: this.form?.value?.description,
        offerPrice: this.form?.value?.price,
        offerlocation: this.form?.value?.location,
        offerImages: this.downloadUrls,
        offerOwnerId: this.authService.getUserId(),
        isBooked: false,
        rating: Math.floor(Math.random() * 5) + 1,
      })
      .subscribe(async () => {
        console.log('saved !');
        await loadEl.dismiss();
        const toastEl = await this.toastCtrl.create({
          message: 'Your offer has been created 👍',
          color: 'success',
          duration: 1500,
        });
        await toastEl.present();
        this.navCtrl.navigateBack('/places/tabs/offers');
      });
  }
}
