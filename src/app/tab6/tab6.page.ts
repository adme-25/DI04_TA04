import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab6',
  templateUrl: './tab6.page.html',
  styleUrls: ['./tab6.page.scss'],
  standalone: false
})
export class Tab6Page implements OnInit {
  datos: number[] = [30, 45, 70, 35, 75, 90, 60];
  categorias: string[] = ["business","entertainment","general","technology","health","science","sports"];
  backgroundColor: string[] = [
            'rgba(255, 0, 0, 0.2)',
            'rgba(0, 255, 0, 0.2)',
            'rgba(0, 0, 255, 0.2)',
            'rgba(255, 255, 0, 0.2)',
            'rgba(255, 0, 255, 0.2)',
            'rgba(0, 255, 255, 0.2)',
            'rgba(128, 128, 128, 0.2)'
          ];
  borderColor: string[] =[
            'rgb(255, 0, 0)',
            'rgb(0, 255, 0)',
            'rgb(0, 0, 255)',
            'rgb(255, 255, 0)',
            'rgb(255, 0, 255)',
            'rgb(0, 255, 255)',
            'rgb(128, 128, 128)'
          ];
  tipoChartSeleccionado: string = "bar-chart";

  constructor() { }

  ngOnInit() {
  }

}
