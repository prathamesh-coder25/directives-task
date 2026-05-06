import { Directive, ElementRef, OnInit } from "@angular/core";


@Directive({
    selector : '[basicCss]'
})
export class CssHighLighterDirective implements OnInit {

    constructor( private _eleRef : ElementRef )
    {
        
    }

    ngOnInit(): void {
        console.log(this._eleRef.nativeElement, 'Directive CssHighLighter Init')
        this._eleRef.nativeElement.style.backgroundColor = 'red'
        this._eleRef.nativeElement.style.color = '#fff'
        this._eleRef.nativeElement.style.padding = '10px'
        
    }
   
    }
