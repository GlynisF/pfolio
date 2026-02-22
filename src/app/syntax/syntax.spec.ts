import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Syntax } from './syntax';

describe('Syntax', () => {
  let component: Syntax;
  let fixture: ComponentFixture<Syntax>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Syntax]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Syntax);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
