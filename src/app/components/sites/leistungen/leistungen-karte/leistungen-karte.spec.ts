import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeistungenKarte } from './leistungen-karte';

describe('LeistungenKarte', () => {
  let component: LeistungenKarte;
  let fixture: ComponentFixture<LeistungenKarte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeistungenKarte],
    }).compileComponents();

    fixture = TestBed.createComponent(LeistungenKarte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
