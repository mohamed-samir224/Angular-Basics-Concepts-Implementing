
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, input, OnInit, Output, viewChild, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OwnedDirective } from '../../Directives/owned-directive';
import { IProduct } from '../../Models/iproduct';
import { StaticProducts } from '../../Services/static-products';
import { Router } from '@angular/router';
import { ApiCall } from '../../Services/api-call';

@Component({
  selector: 'app-products',
  imports: [CommonModule , FormsModule , OwnedDirective],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements AfterViewInit, OnInit {
  /**
   *
   */

  products:IProduct[] = [] as IProduct[];
  @Input() recivedCatId!:number ;
   TotalPrice:number=0;


  @Output() onTotalPriceChange:EventEmitter<number>;

   @ViewChild('countInp')  couninp!:ElementRef

   @ViewChild(Products) prdcomp!:Component

    id!:number

  constructor(private _ServiceStaticProducts:StaticProducts,private _CallAPI:ApiCall ,private _router:Router)
  {
    this.onTotalPriceChange= new EventEmitter<number>();
  }

  
  ngOnInit(): void {
    this._CallAPI.GetAllProducts().subscribe({

      next : (res)=> {this.products = res},
      error: (res2)=>{console.log(res2)}



  })
  }
  ngAfterViewInit(): void {
    console.log(this.couninp.nativeElement.value)

  }
  // onchange(){this.SelectesdcatId=1};


buyFunc(count:string  , Price:number)
{
this.TotalPrice=+count * Price;
this.onTotalPriceChange.emit(this.TotalPrice);
}


// takdeta(content : string)
// {
 
// console.log(content)

// }
// FilterFunc(CateId:string)
// {


//   this.

// }

NavigateToDetails(id : number){


  this.id = id;
  this._router.navigateByUrl(`/Details/${id}` )

}



}
