import { Component } from '@angular/core';

@Component({
  selector: 'app-kontakt',
  imports: [],
  templateUrl: './kontakt.html',
  styleUrl: './kontakt.scss',
})
export class Kontakt {
  contactCards = [
    {
      title: 'TELEFON',
      value: '0 25 93 / 95 08 90',
      icon: '📞',
    },

    {
      title: 'E-MAIL',
      value: 'info@wieschebrock-ofenbau.de',
      icon: '✉️',
    },

    {
      title: 'ADRESSE',
      value: 'Beelener Straße 17\n59302 Oelde',
      icon: '📍',
    },

    {
      title: 'ÖFFNUNGSZEITEN',
      value: 'Termine nach Vereinbarung',
      icon: '🕒',
    },
  ];
}
