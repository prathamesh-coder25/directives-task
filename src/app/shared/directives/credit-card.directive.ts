import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective implements OnInit {
   constructor(
    private _eleRef: ElementRef,
    private _rendrer: Renderer2
  ) { }

  @HostListener('input', ['$event'])
  validateCreditCard(eve: Event) {
    let inputControl = eve.target as HTMLInputElement;
    let val = inputControl.value.replace(/\s+/g, '');


    if (val.length > 16) {
      val = val.substring(0, 16)
    }

    console.log(val)
    console.log(inputControl.nextElementSibling)
    console.log(/[^\d]/.test(val))

    if (/[^\d]/.test(val)) {
      inputControl.nextElementSibling?.classList.remove('d-none')
    } else {
      inputControl.nextElementSibling?.classList.add('d-none')
    }

    val = this.formatCreditCardval(val)
    inputControl.value = val
  }
   ngOnInit(): void {
    let strong = this._rendrer.createElement('strong')
    this._rendrer.addClass(strong, 'text-danger')
    this._rendrer.addClass(strong, 'd-none')
    const msg = this._rendrer.createText(`Plz Enter Valid Value !!!`)
    this._rendrer.appendChild(strong, msg)
    this._rendrer.appendChild(this._eleRef.nativeElement.parentElement, strong)
  }

  formatCreditCardval(str: string) {
    let chunkArr: string[] = []
    for (let i = 0; i < str.length; i = i + 4) {
      let v = str.slice(i, i + 4)
      chunkArr.push(v)
    }
    return chunkArr.join(' ')
  }
}
