import { AfterViewInit, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewInit {
  title = 'vacuum_cleaner';
  private reviewWrapperElement!: HTMLElement | null;

  ngAfterViewInit(): void {
    this.reviewWrapperElement = document.querySelector('.review__wrapper');
    document
      .querySelector('.review__more-text')!
      .addEventListener('click', () => {
        this.reviewWrapperElement!.classList.toggle('opened');
      });
  }
}
