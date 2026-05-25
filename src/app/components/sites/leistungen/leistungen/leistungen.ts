import { Component } from '@angular/core';
import { LeistungenKarte } from '../leistungen-karte/leistungen-karte';
import { NgClass } from "../../../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-leistungen',
  imports: [LeistungenKarte],
  templateUrl: './leistungen.html',
  styleUrl: './leistungen.scss',
})
export class Leistungen {
  services = [
    {
      title: 'STUBENÖFEN',

      description: 'Moderne Stubenöfen für gemütliche Wärme und stilvolles Wohnen.',

      details: `
        Individuelle Planung und hochwertige Stubenöfen
        für maximale Effizienz und einzigartiges Design.
      `,

      imageUrl: 'assets/images/stubenofen.png',

      iconUrl: 'assets/icons/stubenofen_icon.png',
    },

    {
      title: 'PUTZÖFEN',

      description: 'Traditionelle Putzöfen mit moderner Heiztechnik.',

      details: `
        Maßgeschneiderte Putzöfen mit langlebigen Materialien
        und optimaler Wärmespeicherung.
      `,

      imageUrl: 'assets/images/Putzofen.png',

      iconUrl: 'assets/icons/putzofen_icon.png',
    },

    {
      title: 'KACHELÖFEN',

      description: 'Kachelöfen mit zeitlosem Design und effizienter Technik.',

      details: `
        Handgefertigte Kachelöfen für ein angenehmes Raumklima
        und nachhaltige Wärme.
      `,

      imageUrl: 'assets/images/Kachelofen.png',

      iconUrl: 'assets/icons/kachelOfen_icon.png',
    },

    {
      title: 'WASSER TECHNIK',

      description: 'Effiziente wasserführende Heizsysteme für Ihr Zuhause.',

      details: `
        Moderne Wassertechnik zur optimalen Nutzung von Energie
        und nachhaltigem Heizen.
      `,

      imageUrl: 'assets/images/wasserTechnick.png',

      iconUrl: 'assets/icons/wassertechnick_icon.png',
    },

    {
      title: 'SCHORNSTEIN TECHNIK',

      description: 'Sichere und langlebige Schornsteinlösungen.',

      details: `
        Fachgerechte Planung, Sanierung und Neubau
        moderner Schornsteinsysteme.
      `,

      imageUrl: 'assets/images/schornsteine.png',

      iconUrl: 'assets/icons/schornstein_icon.png',
    },

    {
      title: 'THERMISCHE SOLARANLAGEN',

      description: 'Nachhaltige Wärmegewinnung durch Solarenergie.',

      details: `
        Thermische Solaranlagen zur Unterstützung Ihrer
        Heiz- und Warmwassersysteme.
      `,

      imageUrl: 'assets/images/solar.png',

      iconUrl: 'assets/icons/solar_icon.png',
    },

    {
      title: 'WÄRME- PUMPEN',

      description: 'Moderne Wärmepumpen für energieeffizientes Heizen.',

      details: `
        Zukunftssichere Wärmepumpensysteme mit hoher Effizienz
        und niedrigen Betriebskosten.
      `,

      imageUrl: 'assets/images/wärmePumpen.png',

      iconUrl: 'assets/icons/wärmepumpe_icon.png',
    },

    {
      title: 'WARTUNGS- ARBEITEN',

      description: 'Regelmäßige Wartung für maximale Sicherheit.',

      details: `
        Professionelle Wartungsarbeiten und Inspektionen
        für langlebige Heizsysteme.
      `,

      imageUrl: 'assets/images/wartungsarbeiten.png',

      iconUrl: 'assets/icons/wartungsarbeiten_icon.png',
    },
  ];
}
