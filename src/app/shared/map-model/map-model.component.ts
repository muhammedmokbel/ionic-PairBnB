import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { ModalController } from '@ionic/angular';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-map-model',
  templateUrl: './map-model.component.html',
  styleUrls: ['./map-model.component.scss'],
  standalone: false,
})
export class MapModelComponent implements OnInit, AfterViewInit {
  //@ts-expect-error
  @ViewChild('map') mapElement: ElementRef;
  constructor(
    private renderer: Renderer2,
    private modalCtrl: ModalController
  ) {}

  ngOnInit() {}
  ngAfterViewInit(): void {
    this.getGoogleMaps()
      .then((googleMaps) => {
        const mapEl = this.mapElement.nativeElement;
        const map = new googleMaps.Map(mapEl, {
          center: { lat: 30.714224, lng: 31.961452 },

          zoom: 16,
        });

        googleMaps?.event.addListenerOnce(map, 'idle', () => {
          this.renderer.addClass(mapEl, 'visible');
        });
        //@ts-expect-error
        map.addListener('click', (event) => {
          const selectedCoords = {
            lat: event?.latLng?.lat(),
            lng: event?.latLng?.lng(),
          };
          console.log('event', event);
          console.log('selectedCoords', selectedCoords);

          this.modalCtrl.dismiss(selectedCoords, 'confirm');
        });
      })
      .catch((err) => {
        console.log('err', err);
      });
  }

  private getGoogleMaps(): Promise<any> {
    const win = window as any;
    const googleModule = win?.google;
    if (googleModule && googleModule.maps)
      return Promise.resolve(googleModule.maps);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.defer = true;
      script.async = true;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${environment.mapAPIkey}&libraries=maps`;
      document.body.appendChild(script);

      script.addEventListener('load', () => {
        const loadedGoogleModule = win.google;
        console.log('loadedGoogleModule', loadedGoogleModule);
        if (loadedGoogleModule && loadedGoogleModule.maps)
          resolve(loadedGoogleModule.maps);
        else {
          reject('google maps sdk is failed to load!');
        }
      });
    });
  }
}
