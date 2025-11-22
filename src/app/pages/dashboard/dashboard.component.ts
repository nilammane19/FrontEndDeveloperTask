import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  profileForm!: FormGroup;
  constructor(private authService: AuthService, private router: Router,private fb: FormBuilder) {


  }

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      firstName: ['test', [Validators.required]],
      lastName: ['test', [Validators.required]],
      email: ['test@yopmail.com', [Validators.required, Validators.email]],
      phoneCode: ['965', [Validators.required]],
      phoneNumber: ['98563214', [Validators.required]],
      oldPassword: [''],
      newPassword: [''],
      confirmPassword: ['']
    });
  }

  onSubmit() {
    if (this.profileForm.valid) {
      console.log('Form Values:', this.profileForm.value);
      alert('Profile updated successfully!');
      
    } else {
      alert('Please fill all required fields');
    }
  }

  
  get f() {
    return this.profileForm.controls ;
  }
  

}
