import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuotationGenerateComponent } from './quotation-generate.component';

describe('QuotationGenerateComponent', () => {
  let component: QuotationGenerateComponent;
  let fixture: ComponentFixture<QuotationGenerateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuotationGenerateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuotationGenerateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
