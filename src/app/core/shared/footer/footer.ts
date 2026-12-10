import { Component } from '@angular/core';

import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLinkedin, faSquareGithub, faStackOverflow } from '@fortawesome/free-brands-svg-icons';
import { faUser } from '@fortawesome/free-solid-svg-icons';


@Component({
    imports: [FaIconComponent],
    selector: 'tb-footer',
    styleUrl: './footer.less',
    templateUrl: './footer.html',
})
export class Footer {

    protected readonly faUser = faUser;
    protected readonly faLinkedin = faLinkedin;
    protected readonly faSquareGithub = faSquareGithub;
    protected readonly faStackOverflow = faStackOverflow;
}
