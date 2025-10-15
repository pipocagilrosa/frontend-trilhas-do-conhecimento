import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trailStatus',
  standalone: false
})
export class TrailStatusPipe implements PipeTransform {

  private translations: { [key: string]: string } = {
    'not_started': 'Não Iniciado',
    'in_progress': 'Em Andamento',
    'completed': 'Concluído',
  };

  transform(value: string): string {
    return this.translations[value.toLowerCase()] || value;
  }

}
