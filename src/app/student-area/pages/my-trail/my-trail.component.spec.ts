import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyTrailComponent } from './my-trail.component';

describe('MyTrailComponent', () => {
  let component: MyTrailComponent;
  let fixture: ComponentFixture<MyTrailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyTrailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyTrailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
