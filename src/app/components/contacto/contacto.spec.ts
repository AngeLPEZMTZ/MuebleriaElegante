import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';
import { ContactoService } from '../../services/contacto';

describe('Contacto', () => {
  let component: ContactoService;
  let fixture: ComponentFixture<ContactoService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactoService],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactoService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
