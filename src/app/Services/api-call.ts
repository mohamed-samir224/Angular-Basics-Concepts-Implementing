import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProduct } from '../Models/iproduct';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiCall {

  
  Products:IProduct[]=[]as IProduct[];

  constructor(private HttpClient:HttpClient) 
  {

   }


   GetAllProducts():Observable<IProduct[]>
          {
            return this.HttpClient.get<IProduct[]>(`http://localhost:3000/Products`);

          }


          getProductById(id:number):Observable<IProduct>
          {
             return this.HttpClient.get<IProduct>(`http://localhost:3000/Products/${id}`)


          }

          getProductByCatId(catid:number):Observable<IProduct[]> | null
          {

            return this.HttpClient.get<IProduct[]>(`http://localhost:3000/Products?CateId=${catid}`)


          }
}
