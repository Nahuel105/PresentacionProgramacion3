import { Component } from '@angular/core';
import { SharedModule } from '../../Reutilizable/shared/shared-module';
import {RouterLink, RouterOutlet } from '@angular/router';


@Component({
  imports: [SharedModule, RouterOutlet, RouterLink],
  selector: 'app-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {}
