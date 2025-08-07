import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appOwnedDirective]'
})
export class OwnedDirective {


  @Input() externalcolor:string='black';
  
  constructor(public ele:ElementRef) {
    ele.nativeElement.style.backgroundColor='gray';
   }


  //  onchange(ele:ElementRef)
  //  {

  //   ele.nativeElement.style.backgroundColor='green';


  //  }

   @HostListener('mouseover')  over()
   {

    this.ele.nativeElement.style.backgroundColor=this.externalcolor;
   }
   @HostListener('mouseout')  outn()
   {

    this.ele.nativeElement.style.backgroundColor='Pink';
   }

}
