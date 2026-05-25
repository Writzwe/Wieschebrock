import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CdkAriaLive } from "../../../../node_modules/@angular/cdk/types/_a11y-module-chunk";

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  onSocialClick(platform: string) {
    let url = '';
    switch (platform) {
      case 'facebook':
        url = 'https://www.facebook.com/yourpage';
        break;
      case 'instagram':
        url = 'https://www.instagram.com/wieschebrockmartin/';
        break;
      case 'linkedin':
        url = 'https://www.linkedin.com/company/yourcompany';
        break;
    }
    if (url) {
      window.open(url, '_blank');
    }
  }
}
