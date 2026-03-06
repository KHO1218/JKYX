import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TransactionHistoriesPagePage } from './transaction-histories-page.page';

describe('TransactionHistoriesPagePage', () => {
  let component: TransactionHistoriesPagePage;
  let fixture: ComponentFixture<TransactionHistoriesPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionHistoriesPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
