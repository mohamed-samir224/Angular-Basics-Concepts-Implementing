import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StaticProducts } from '../../Services/static-products';
import { IProduct } from '../../Models/iproduct';
import { Products } from '../products/products';
import { HttpClient } from '@angular/common/http';
import { ApiCall } from '../../Services/api-call';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {

  Product:IProduct | null =null;
  CurrentId:number=0;
  serv!:StaticProducts;
  /**
   *
   */
  constructor(public _activateRoute:ActivatedRoute , public _staticprd:StaticProducts , private _route:Router ,private _callapi : ApiCall, private _httpclient:HttpClient) {
    // this.CurrentId = Number(_activateRoute.snapshot.paramMap.get('id'))
    // this.serv = _staticprd

    


  }
   ngOnInit(): void{
  //   this.Product = this.serv.getProductById(this.CurrentId)
     this._activateRoute.paramMap.subscribe((params)=>
      { 
     
        this.CurrentId = Number(params.get('id')),
     
        this._callapi.getProductById(this.CurrentId).subscribe(
     
          {

     
            next:(res)=>{


     
              this.Product = res


     
            },
     
            error:(res2)=>{res2}



     
          })
    
   
        }

  
  )

  }



  prev()
  {

    let arrOfIds = this._staticprd.Ids();

    // let prd = this._staticprd.getProductById(this.CurrentId)

    let currentindex = arrOfIds.findIndex((id) => id==this.CurrentId);

    this._route.navigateByUrl(`/Details/${arrOfIds[currentindex-1]}`)
    



  }
  Next(){

    let arrOfIds = this._staticprd.Ids();

    let currentindex = arrOfIds.findIndex((id) => id==this.CurrentId);

    this._route.navigateByUrl(`/Details/${arrOfIds[currentindex+1]}`)


  }



}
