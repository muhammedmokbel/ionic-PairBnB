import { Component, OnInit } from '@angular/core';
import { AuthService } from './auth';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  standalone: false,
})
export class AuthPage implements OnInit {
  isLogin: boolean = true;
  constructor(
    private _authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async onLogin(form: NgForm) {
    if (form.invalid) return;
    const loadEl = await this.loadingCtrl.create({ message: 'Logging...' });
    await loadEl.present();
    try {
      const isLoggedIn = await this._authService.login(
        form.value.email,
        form.value.password
      );
      if (isLoggedIn) {
        loadEl.dismiss();
        this.router.navigateByUrl('/places/tabs/discover');
      }
    } catch (err: unknown) {
      console.log('err', err);
      const toastEl = await this.toastCtrl.create({
        //@ts-expect-error
        message: err?.message,
        color: 'danger',
        duration: 3000,
        position: 'bottom',
        swipeGesture: 'vertical',
      });
      await toastEl.present();
      loadEl.dismiss();
    }
  }
  async onSignUp(form: NgForm) {
    if (form.invalid) return;
    const loadEl = await this.loadingCtrl.create({
      message: 'Creating Your Account... 🙋',
    });
    loadEl.present();
    try {
      await this._authService.signUp(form.value.email, form.value.password);
      loadEl.dismiss();
      form.resetForm();
      this.isLogin = true;
    } catch (err) {
      const toastEl = await this.toastCtrl.create({
        //@ts-expect-error
        message: err?.message,
        color: 'danger',
        duration: 3000,
        position: 'bottom',
        swipeGesture: 'vertical',
      });
      await toastEl.present();
      loadEl.dismiss();
    }
  }

  async onSwitchMode(loginForm: NgForm) {
    const loadEl = await this.loadingCtrl?.create({
      message: 'loading...',
    });
    loadEl.present();
    setTimeout(() => {
      this.isLogin = !this.isLogin;
      loginForm.reset();
      loadEl.dismiss();
    }, 1000);
  }
}
