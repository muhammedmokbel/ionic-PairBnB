import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { sendEmailVerification, User, AuthErrorCodes } from 'firebase/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _userIsAuthenticated = false;

  constructor(private firebaseAuth: AngularFireAuth, private router: Router) {
    // check the exisiting session or not :))
    if (localStorage.getItem('userCredential')) {
      this._userIsAuthenticated = true;
      this.router.navigateByUrl('/places/tabs/discover');
    }
  }

  getUserIsAuthenticated() {
    return this._userIsAuthenticated;
  }
  async signUp(email: string, password: string) {
    try {
      const userCredential =
        await this.firebaseAuth.createUserWithEmailAndPassword(email, password);
      return userCredential;
    } catch (err) {
      //@ts-expect-error
      switch (err?.code) {
        case AuthErrorCodes.EMAIL_EXISTS:
          throw new Error('The email already exists');
        default:
          throw new Error('something went error!');
      }
    }

    // if (userCredential.user) {
    //   await this.sendVerificationMail(userCredential.user);
    // }
  }
  // Send Verification Email
  async sendVerificationMail(user: User) {
    await sendEmailVerification(user);
  }
  // Check if email is verified
  async isEmailVerified(): Promise<boolean> {
    const user = await this.firebaseAuth.currentUser;
    return !!user?.emailVerified;
  }
  async login(email: string, password: string) {
    try {
      const userCredential = await this.firebaseAuth.signInWithEmailAndPassword(
        email,
        password
      );

      this._userIsAuthenticated = true;
      localStorage.setItem('userCredential', JSON.stringify(userCredential));

      return userCredential;
    } catch (err) {
      //@ts-expect-error
      switch (err?.code) {
        case AuthErrorCodes.INVALID_LOGIN_CREDENTIALS:
          throw new Error('invalid email or password!');
        default:
          throw new Error('something went error!');
      }
    }
  }
  getUserId() {
    if (localStorage && localStorage.getItem('userCredential')) {
      const userCredential = JSON.parse(
        localStorage.getItem('userCredential') as string
      );
      return userCredential?.user?.uid;
    }
  }
  async logout() {
    await this.firebaseAuth.signOut();
    this._userIsAuthenticated = false;
    localStorage.clear();
  }
}
