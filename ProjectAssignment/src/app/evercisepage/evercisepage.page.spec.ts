import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EvercisepagePage } from './evercisepage.page';

describe('EvercisepagePage', () => {
  let component: EvercisepagePage;
  let fixture: ComponentFixture<EvercisepagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EvercisepagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
