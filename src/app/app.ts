import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Components/NavbarComponent/navbar/navbar';
import { Footer } from './Components/FooterComponent/Footer/footer/footer';
// import { Product } from './Components/ProductComponent/product/product';
import { Order } from "./Components/order/order";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'ECOMMERCEAPP';
}
