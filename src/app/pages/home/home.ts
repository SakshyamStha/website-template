import { Component } from '@angular/core';
import { Hero } from './sections/hero';
import { EventTicker } from './sections/event-ticker';
import { Halls } from './sections/halls';
import { Amenities } from './sections/amenities';
import { Packages } from './sections/packages';
import { Stats } from './sections/stats';
import { Gallery } from './sections/gallery';
import { Testimonials } from './sections/testimonials';
import { Enquiry } from './sections/enquiry';

@Component({
  selector: 'app-home',
  imports: [Hero, EventTicker, Halls, Amenities, Packages, Stats, Gallery, Testimonials, Enquiry],
  template: `
    <app-hero />
    <app-event-ticker />
    <app-halls />
    <app-amenities />
    <app-packages />
    <app-stats />
    <app-gallery />
    <app-testimonials />
    <app-enquiry />
  `,
})
export class Home {}
