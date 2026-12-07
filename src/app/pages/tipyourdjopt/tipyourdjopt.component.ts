import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TipYourDjComponent } from '../tipyourdj/tipyourdj.component';

/**
 * /tipyoudjopt — same as /tipyourdj, but the tip amount is optional
 * and the Comment field appears above Amount tipped.
 */
@Component({
  selector: 'app-tipyourdjopt',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipyourdjopt.component.html',
  styleUrl: '../tipyourdj/tipyourdj.component.scss'
})
export class TipYourDjOptComponent extends TipYourDjComponent {
  override readonly amountOptional = true;
}
