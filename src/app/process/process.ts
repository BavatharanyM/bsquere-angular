import { Component } from '@angular/core';

interface Pros {
  title: string;
  text: string;
  
}

@Component({
  imports: [],
  selector: 'app-process',
  styleUrl: './process.css',
  templateUrl: './process.html',
})
export class Process {
steps: Pros[] = [
    { title: 'We talk', text : ''},
    { title: 'You get a fixed price', text : ''},
    { title: 'I build, you check', text : ''},
    {title: 'It goes live', text : ''},
  ];


}
