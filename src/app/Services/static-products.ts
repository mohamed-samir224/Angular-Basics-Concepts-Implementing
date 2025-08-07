import { Injectable } from '@angular/core';
import { IProduct } from '../Models/iproduct';

@Injectable({
  providedIn: 'root'
})
export class StaticProducts {
  Products:IProduct[]=[]as IProduct[];

  constructor() {  
    
    
}

          


          Ids():number[]{

            return this.Products.map((prds)=> prds.Id)
          }

}
