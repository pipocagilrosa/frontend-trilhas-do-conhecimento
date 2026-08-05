import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, Router } from '@angular/router';
import { RequestService } from '../../../core/http/request.service';
import { SessionService } from '../../../shared/services/session.service';
import { DialogService } from '../../../shared/services/dialog.service';
import { Course } from '../../../models/course.model';

@Component({
  selector: 'app-career-detail',
  standalone: false,
  templateUrl: './career-detail.component.html',
  styleUrl: './career-detail.component.css'
})
export class CareerDetailComponent {

  career?: Career
  buttonTitle: string = 'Inscreva-se na Trilha'
  hasAuth: boolean = false
  subscribed: any = false

  constructor(
    private activatedRoute: ActivatedRoute,
    private sessionService: SessionService,
    private router: Router,
    private requestService: RequestService,
    private dialogService: DialogService
  ) {
    this.career = new Career()
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ career }) => {
      this.career = career
    })
    this.hasAuth = this.sessionService.hasAuth()
    const courseOrder = ['Iniciante', 'Intermediário', 'Avançado']
    this.subscribed = this.career!.subscribed
    if (this.hasAuth) {
      if (this.subscribed) {
        this.buttonTitle = 'Acesse sua trilha'
      }
    }
    if(this.career?.categories){
     this.career.categories.sort((a, b) =>  courseOrder.indexOf(a.level as string) - courseOrder.indexOf(b.level as string))
    }
  }

  navigateTo() {
    if (this.hasAuth) {
      if (this.subscribed) {
        const studentId = sessionStorage.getItem('sub')
        const path = `student/${studentId}/my-list`
        this.router.navigate([path])
      } else {
        const body = {
          careerTrackId: this.career!.id
        }
        const auth: any = sessionStorage.getItem('auth')

        this.requestService.post(body, 'career-tracks/enroll', true, auth).subscribe({
          next: () => {
            this.dialogService.openConfirmationDialog()
          },
          error: (error) => {
            console.log(error)
          }
        })
      }
    } else {
      this.router.navigate(['login'])
    }
  }

}
