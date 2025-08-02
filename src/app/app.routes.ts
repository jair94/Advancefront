
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Customer } from './modules/customer/customer';
import { Product } from './modules/product/product';
import { Invoice } from './modules/invoice/invoice';

export const routes: Routes = [
    { path: '', component: Home},
    { path: 'customer', component: Customer },
    { path: 'product', component: Product },
    { path: 'invoice', component: Invoice },
];
