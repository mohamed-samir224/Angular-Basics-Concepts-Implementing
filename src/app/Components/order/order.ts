import { Component, Input, OnInit, Output, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Icategory } from './../../Models/icategory';
import { Products } from '../products/products';
import { RouterOutlet } from '@angular/router';
import { ApiCall } from '../../Services/api-call';

@Component({
  selector: 'app-order',
  imports: [Products, FormsModule, CommonModule],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class Order implements OnInit {

  Categories:Icategory[] = [] as Icategory[] ;

totalpriceinparent:number=0;


  @Output() SelectesdcatId!:number;
  @Input() TotalPriceWillDisplayOnParent:number=0;

/**
 *
 */
constructor(private _callapi:ApiCall) {


  
}
  ngOnInit(): void {
    this._callapi.getProductByCatId(this.SelectesdcatId)?.subscribe(
  {

    next:(res)=>{this.Categories=res},
    error:(res2)=>{console.log(res2)}



  })
  }


CalcTotalPriceOnparent(InPutPriceFromEvent:number)
{

  this.TotalPriceWillDisplayOnParent= InPutPriceFromEvent;


}
}
