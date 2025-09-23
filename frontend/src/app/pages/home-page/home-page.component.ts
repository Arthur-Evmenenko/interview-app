import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PollsComponent } from './components/polls/polls.component';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule, PollsComponent, HeaderComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
