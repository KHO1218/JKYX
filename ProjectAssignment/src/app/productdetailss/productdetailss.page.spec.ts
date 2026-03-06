import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductdetailssPage } from './productdetailss.page';

describe('ProductdetailssPage', () => {
  let component: ProductdetailssPage;
  let fixture: ComponentFixture<ProductdetailssPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductdetailssPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
