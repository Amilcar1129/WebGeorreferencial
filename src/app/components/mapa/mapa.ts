import { Component, Input, Output, EventEmitter, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeatureCollection } from 'geojson';
import * as L from 'leaflet';

@Component({
  selector: 'app-mapa',
  standalone: true,
  imports: [CommonModule],
  template: `<div #mapElement style="height: {{altura}}px; width: 100%;"></div>`
})
export class MapaComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mapElement') private mapElement!: ElementRef;
  @Input() altura = 400;
  @Input() centro: [number, number] = [-0.95, -80.75];
  @Input() zoom = 9;
  @Input() geojson: FeatureCollection | null = null;
  @Output() clickMarcador = new EventEmitter<string>(); // emite el id de la comunidad

  private map!: L.Map;
  private geojsonLayer: L.GeoJSON | null = null;

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    this.map = L.map(this.mapElement.nativeElement).setView(this.centro, this.zoom);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
    }).addTo(this.map);

    if (this.geojson) {
      this.cargarGeoJSON(this.geojson);
    }
  }
//  cargarGeoJSON(geojson: FeatureCollection): void {

  cargarGeoJSON(geojson: FeatureCollection): void {
    if (this.geojsonLayer) {
      this.geojsonLayer.remove();
    }
    this.geojsonLayer = L.geoJSON(geojson, {
      pointToLayer: (feature, latlng) => L.marker(latlng),
      onEachFeature: (feature, layer) => {
        const nombre = feature.properties?.nombre || 'Sin nombre';
        const id = feature.properties?.id;
        layer.bindPopup(`<b>${nombre}</b>`);
        layer.on('click', () => {
          this.clickMarcador.emit(id);
        });
      }
    }).addTo(this.map);
  }

  limpiarGeoJSON(): void {
    if (this.geojsonLayer) {
      this.geojsonLayer.remove();
      this.geojsonLayer = null;
    }
  }

  ngOnDestroy(): void {
    if (this.map) this.map.remove();
  }
}