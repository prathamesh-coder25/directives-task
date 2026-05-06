import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CssHighLighterDirective } from './shared/directives/cssHighLighter.directive';
import { cssHighLighterWithRendrerDirective } from './shared/directives/cssHighLighterWithRendrer.directive';
import { CreditCardDirective } from './shared/directives/credit-card.directive';

@NgModule({
  declarations: [
    AppComponent,
    CssHighLighterDirective,
    cssHighLighterWithRendrerDirective,
    CreditCardDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
