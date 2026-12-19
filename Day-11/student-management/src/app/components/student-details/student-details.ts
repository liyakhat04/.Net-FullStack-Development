import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { students, Student } from '../../data/students';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {

  student: Student | undefined;

  constructor(private route: ActivatedRoute) {

    this.route.paramMap.subscribe(params => {

      const id = Number(params.get('id'));

      this.student = students.find(
        student => student.id === id
      );

    });

  }
}