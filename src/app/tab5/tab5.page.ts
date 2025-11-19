import { Component, OnInit } from '@angular/core';
import { ComponentesModule } from "../componentes/componentes-module";

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  standalone: false
})
export class Tab5Page implements OnInit {
  tipoChartSeleccionado: String = "bar-chart";
  constructor() { }

  ngOnInit() {
  }
  CambioSegmento(event: any){
    this.tipoChartSeleccionado = event.detail.value;
  }

}
