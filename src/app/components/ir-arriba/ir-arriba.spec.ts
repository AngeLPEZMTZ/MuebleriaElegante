import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IrArriba } from './ir-arriba';

describe('IrArriba', () => {
  let component: IrArriba;
  let fixture: ComponentFixture<IrArriba>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IrArriba],
    }).compileComponents();

    fixture = TestBed.createComponent(IrArriba);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
