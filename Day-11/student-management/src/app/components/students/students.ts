import { Component } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { StudentCard } from '../student-card/student-card';
import { students, Student } from '../../data/student';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCard, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  allStudents = students;
  filteredStudents: Student[] = students;

  department: string | null = null;

  constructor(private route: ActivatedRoute) {

    this.route.queryParamMap.subscribe(params => {

      this.department = params.get('department');

      if (this.department) {
        this.filteredStudents = this.allStudents.filter(
          student => student.department === this.department
        );
      } else {
        this.filteredStudents = this.allStudents;
      }

    });

  }
}