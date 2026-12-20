import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, UserRole } from '../models/user.model';

interface CredentialRecord extends User {
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USER_STORAGE_KEY = 'emp_mgmt_user';
  private readonly ROLE_STORAGE_KEY = 'emp_mgmt_role';

  private readonly staticUsers: CredentialRecord[] = [
    {
      id: 1,
      name: 'System Administrator',
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN',
      department: 'Administration',
      designation: 'HR & Operations Admin'
    },
    {
      id: 102,
      name: 'Priya Sharma',
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE',
      department: 'Engineering',
      designation: 'Full Stack Developer'
    }
  ];

  private currentUserSubject = new BehaviorSubject<User | null>(this.loadStoredUser());
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  login(email: string, password: string): User | null {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = this.staticUsers.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!matched) {
      return null;
    }

    const user: User = {
      id: matched.id,
      name: matched.name,
      email: matched.email,
      role: matched.role,
      department: matched.department,
      designation: matched.designation
    };

    localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(this.ROLE_STORAGE_KEY, user.role);
    this.currentUserSubject.next(user);
    return user;
  }

  logout(): void {
    localStorage.removeItem(this.USER_STORAGE_KEY);
    localStorage.removeItem(this.ROLE_STORAGE_KEY);
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  getCurrentUser(): User | null {
    return this.loadStoredUser();
  }

  getUserRole(): UserRole | null {
    const role = localStorage.getItem(this.ROLE_STORAGE_KEY);
    if (role === 'ADMIN' || role === 'EMPLOYEE') {
      return role;
    }
    return null;
  }

  private loadStoredUser(): User | null {
    const raw = localStorage.getItem(this.USER_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as User;
    } catch {
      localStorage.removeItem(this.USER_STORAGE_KEY);
      localStorage.removeItem(this.ROLE_STORAGE_KEY);
      return null;
    }
  }
}
