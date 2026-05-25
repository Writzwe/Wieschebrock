import { Component } from '@angular/core';

@Component({
  selector: 'app-jobs',
  imports: [],
  templateUrl: './jobs.html',
  styleUrl: './jobs.scss',
})
export class Jobs {
  imageCards = [
    {
      title: 'Auf dem Dach',
      image: 'assets/images/schornsteine.png',
    },

    {
      title: 'Im Außenbereich',
      image: 'assets/images/wärmePumpen.png',
    },

    {
      title: 'Im Wohnraum',
      image: 'assets/images/Putzofen.png',
    },


    {
      title: 'Im Keller',
      image: 'assets/images/wasserTechnick.png',
    },
  ];

  benefits = [
    {
      icon: '👨‍👩‍👧',
      title: 'FAMILIÄRES TEAM',
      text: 'Wir arbeiten zusammen, unterstützen uns und feiern Erfolge gemeinsam.',
    },

    {
      icon: '🎓',
      title: 'WEITERENTWICKLUNG',
      text: 'Wir fördern deine Stärken und unterstützen dich bei Weiterbildungen.',
    },

    {
      icon: '💶',
      title: 'ATTRAKTIVE VERGÜTUNG',
      text: 'Leistung wird bei uns wertgeschätzt – mit fairer Bezahlung und Benefits.',
    },

  {
      icon: '🏆',
      title: 'Moderne Geräte',
      text: 'Wir setzen auf moderne Geräte um dir eine optimale Arbeitsumgebung zu bieten.',
    },

    {
      icon: '🔥',
      title: 'Sicherer Arbeitsplatz',
      text: 'Bei uns findest du einen sicheren Arbeitsplatz mit langfristigen Perspektiven.',
    },
  ];
}
