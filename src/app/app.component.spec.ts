import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AppComponent } from './app.component';
import { InventoryComponent } from './components/inventory/inventory.component';
import { InventoryService } from './services/inventory.service';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach( () => {
    TestBed.configureTestingModule({
      declarations: [
        AppComponent,
        InventoryComponent
      ],
      imports: [
        HttpClientTestingModule
      ],
      providers: [InventoryService]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    //fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it(`should have as title 'colijn-test-facede-observer'`, () => {
    expect(component.title).toEqual('colijn-test-facede-observer');
  });

  it('should render app-inventory component', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('app-inventory')).not.toBeNull();
  });
});
