import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookTrainingComponent } from './book-training.component';

describe('BookTrainingComponent', () => {
  let component: BookTrainingComponent;
  let fixture: ComponentFixture<BookTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookTrainingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
