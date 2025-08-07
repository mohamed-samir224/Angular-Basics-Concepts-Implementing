import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { Details } from './Components/details/details';
import { Vision } from './Components/vision/vision';
import { Values } from './Components/values/values';
import { AboutUs } from './Components/about-us/about-us';
import { NotFound } from './Components/not-found/not-found';
import { Order } from './Components/order/order';
import { Products } from './Components/products/products';


export const routes: Routes = [

        {path:'' , component:Home},
        {path : 'Home', component : Home},


        {path : 'Details/:id' , component: Details },
        {path : 'Products' ,  component : Products},
        {path : 'About' ,  component: AboutUs, children:[
        {path : 'Vision' , component : Vision},
        {path : 'Values', component : Values},
            ],},
        {path : 'NotFound' , component : NotFound},
        {path : 'Order' ,  component : Order},
        {path :'**' , component : NotFound}






];
