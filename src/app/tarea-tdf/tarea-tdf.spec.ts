import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TareaTdf } from './tarea-tdf';

describe('TareaTdf', () => {
  let component: TareaTdf;
  let fixture: ComponentFixture<TareaTdf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TareaTdf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TareaTdf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
