import { Directive, ElementRef, HostBinding, HostListener, OnInit, Renderer2 } from "@angular/core";


@Directive({
    selector : '[advanceCss]'
})

export class cssHighLighterWithRendrerDirective implements OnInit{

    @HostBinding('style.backgroundColor') bgColor : string = 'transparent'

    constructor(
        private _eleRef : ElementRef, private _rendrer : Renderer2 ){}

    ngOnInit(): void { }

    @HostListener('mouseover')
    onMouseOver(){
      this.bgColor = 'blue'
       
    }

    @HostListener('mouseout')
    onMouseOut(){
       this.bgColor = 'transparent'

    }
}