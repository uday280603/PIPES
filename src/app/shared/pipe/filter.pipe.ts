import { Pipe, PipeTransform } from '@angular/core';
import { ICrci } from '../models/crciketers';
import { filter } from 'rxjs';

@Pipe({
  name: 'filterPlayer',
})
export class FilterPipe implements PipeTransform {

  transform(value: ICrci[], serchValue: string , serchType : string): ICrci[] {
    if(!serchValue){
        return value
    }
    
    return value.filter((p: any) => {
      return p[serchType].toLowerCase().includes(serchValue.toLowerCase());
    });
  }
}
