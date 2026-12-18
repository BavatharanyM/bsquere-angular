import { Component } from '@angular/core';

interface Service {
  title: string;
  text: string;
}

@Component({
  imports: [],
  selector: 'app-services',
  styleUrl: './services.css',
  templateUrl: './services.html',
})

export class Services {
  services: Service[] = [
    { title: 'Take bookings', text: 'Customers choose a service and a time.' },
    { title: 'Sell online', text: 'Show your products and take orders.' },
    { title: 'Collect enquiries', text: 'A short form that sends the answers to you.' },
  ];
}
