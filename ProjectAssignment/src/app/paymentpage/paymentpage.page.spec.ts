import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaymentpagePage } from './paymentpage.page';

describe('PaymentpagePage', () => {
  let component: PaymentpagePage;
  let fixture: ComponentFixture<PaymentpagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
