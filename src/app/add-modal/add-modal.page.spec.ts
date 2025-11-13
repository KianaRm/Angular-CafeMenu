import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddModalPage } from './add-modal.page';

describe('AddModalPage', () => {
  let component: AddModalPage;
  let fixture: ComponentFixture<AddModalPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AddModalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
