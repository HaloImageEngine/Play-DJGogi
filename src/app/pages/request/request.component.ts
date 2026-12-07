import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TipYourDjComponent } from '../tipyourdj/tipyourdj.component';

/**
 * /requests — same as /tipyoudjopt (Comment above optional Amount tipped),
 * with a "Request a SONG! / from DJ GOGI" heading.
 */
@Component({
  selector: 'app-request',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './request.component.html',
  styleUrls: ['../tipyourdj/tipyourdj.component.scss', './request.component.scss']
})
export class RequestComponent extends TipYourDjComponent {
  override readonly amountOptional = true;
}
