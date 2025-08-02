import { Component } from '@angular/core';
import { Menu } from '../../components/menu/menu';
import { Redes } from '../../components/redes/redes';

@Component({
  selector: 'app-invoice',
  imports: [Menu, Redes],
  templateUrl: './invoice.html',
  styleUrl: './invoice.css'
})
export class Invoice {

}
