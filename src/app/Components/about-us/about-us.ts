import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-about-us',
  imports: [RouterOutlet , RouterLink],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css'
})
export class AboutUs {


  /**
   *
   */
  constructor(private _router:Router) {
    
  }


    Val()
  {
  return this._router.navigate(['/About/Values']);

  }

}
