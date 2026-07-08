import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

interface OpeningHour {
  day: string;
  hours: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly year = new Date().getFullYear();

  protected readonly menuCategories: MenuCategory[] = [
    {
      id: 'predjedla',
      label: 'Predjedlá',
      items: [
        {
          name: 'Bruschetta al Pomodoro',
          description: 'Opečený chlieb, paradajky, bazalka, cesnak, olivový olej',
          price: '5,50 €',
        },
        {
          name: 'Carpaccio z hovädzieho',
          description: 'Tenučké plátky hovädzej sviečkovice, parmezán, rukola',
          price: '8,90 €',
        },
        {
          name: 'Caprese',
          description: 'Mozzarella di Bufala, paradajky, bazalkové pesto',
          price: '6,50 €',
        },
      ],
    },
    {
      id: 'hlavne',
      label: 'Hlavné jedlá',
      items: [
        {
          name: 'Risotto ai Funghi',
          description: 'Krémové rizoto s hríbmi a parmezánom',
          price: '12,90 €',
        },
        {
          name: 'Tagliatelle al Ragù',
          description: 'Domáce cestoviny s dusenou hovädzou omáčkou',
          price: '11,50 €',
        },
        {
          name: 'Grilovaný losos',
          description: 'Losos, citrónové maslo, sezónna zelenina',
          price: '15,90 €',
        },
        {
          name: 'Pizza Margherita',
          description: 'Paradajková omáčka, mozzarella, čerstvá bazalka',
          price: '9,50 €',
        },
      ],
    },
    {
      id: 'dezerty',
      label: 'Dezerty',
      items: [
        {
          name: 'Tiramisu',
          description: 'Klasický taliansky dezert s mascarpone a kávou',
          price: '4,90 €',
        },
        { name: 'Panna Cotta', description: 'Vanilkový krém s lesným ovocím', price: '4,50 €' },
      ],
    },
  ];

  protected readonly activeCategory = signal('predjedla');

  protected setActiveCategory(id: string): void {
    this.activeCategory.set(id);
  }

  protected readonly openingHours: OpeningHour[] = [
    { day: 'Pondelok – Štvrtok', hours: '11:00 – 22:00' },
    { day: 'Piatok – Sobota', hours: '11:00 – 23:30' },
    { day: 'Nedeľa', hours: '12:00 – 21:00' },
  ];

  protected readonly reservationName = signal('');
  protected readonly reservationDate = signal('');
  protected readonly reservationTime = signal('');
  protected readonly reservationGuests = signal(2);
  protected readonly reservationSubmitted = signal(false);

  protected submitReservation(): void {
    this.reservationSubmitted.set(true);
  }
}
