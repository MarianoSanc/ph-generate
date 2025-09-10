import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PhGenerateComponent } from './ph-generate.component';

describe('PhGenerateComponent', () => {
  let component: PhGenerateComponent;
  let fixture: ComponentFixture<PhGenerateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PhGenerateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PhGenerateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
