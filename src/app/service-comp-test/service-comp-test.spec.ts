import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceCompTest } from './service-comp-test';

describe('ServiceCompTest', () => {
  let component: ServiceCompTest;
  let fixture: ComponentFixture<ServiceCompTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceCompTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceCompTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
