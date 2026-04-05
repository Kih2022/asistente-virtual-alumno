import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nivel0Component } from './nivel-0.component';

describe('Nivel0Component', () => {
  let component: Nivel0Component;
  let fixture: ComponentFixture<Nivel0Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Nivel0Component]
    });
    fixture = TestBed.createComponent(Nivel0Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
