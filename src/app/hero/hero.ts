import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hero',
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {
  demos = [
    { tab: 'Shop', title: 'Fresh finds on your high street' },
    { tab: 'Café', title: 'Slow mornings, good coffee' },
  ];
  selected = signal(0);
  currently_selected = computed(() => this.demos[this.selected()]);
}
