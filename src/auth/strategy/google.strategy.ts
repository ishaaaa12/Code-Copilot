// // auth/strategies/google.strategy.ts
// import { PassportStrategy } from '@nestjs/passport';
// import { Injectable } from '@nestjs/common';
// import { Profile, Strategy } from 'passport-google-oauth20';
// import { AuthService } from '../auth.service';

// @Injectable()
// export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
//   constructor(private readonly authService: AuthService) {
//     super({
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: 'http://localhost:3000/auth/google/callback',
//       scope: ['email', 'profile'],
//     });
//   }

//   async validate(accessToken: string, refreshToken: string, profile: Profile) {
//     const { emails, displayName, id } = profile;
//     const email = emails?.[0]?.value;

//     return this.authService.validateOAuthUser({
//       provider: 'google',
//       providerId: id,
//       email,
//       name: displayName,
//     });
//   }
// }
