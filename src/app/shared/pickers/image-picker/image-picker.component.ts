import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { Platform } from '@ionic/angular';
import { pickedImage } from 'src/app/places/imagePicker.model';

@Component({
  selector: 'app-image-picker',
  templateUrl: './image-picker.component.html',
  styleUrls: ['./image-picker.component.scss'],
  standalone: false,
})
export class ImagePickerComponent implements OnInit {
  selectedImage: pickedImage[] = [];
  @Output() onPickedImage: EventEmitter<pickedImage[]> = new EventEmitter();
  constructor(private platform: Platform) {}

  ngOnInit() {}

  deleteImage() {}

  async takePhoto() {
    if (Capacitor.getPlatform() === 'web') {
      try {
        const limit = 6;
        const result = await Camera.pickImages({
          quality: 80,
          limit, // max images
        });

        result?.photos?.slice(0, limit + 1).forEach((photo) => {
          this.selectedImage.push({
            imageUrl: `${photo.webPath}`,
            format: photo?.format,
          });
        });
        this.onPickedImage.emit(this.selectedImage);
      } catch (err) {}
    } else {
      try {
        const image = await Camera.getPhoto({
          quality: 90,
          allowEditing: true,
          resultType: CameraResultType.Uri,
          correctOrientation: true,
          source: CameraSource.Prompt,
        });
        this.selectedImage.push({
          imageUrl: `${image.webPath}`,
          format: image?.format,
        });
        this.onPickedImage.emit(this.selectedImage);
      } catch (err) {}
    }
  }
}
