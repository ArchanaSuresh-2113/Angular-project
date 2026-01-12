import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Apiservices } from '../apiservices'; // path is correct

@Component({
  selector: 'app-coustomerlist',
  standalone: true,
  imports: [CommonModule], //  REQUIRED for *ngFor
  templateUrl: './coustomerlist.html',
  styleUrls: ['./coustomerlist.css']
})
export class Coustomerlist implements OnInit {

  // Holds API data for table
  coustomerList: any[] = [];

  constructor(private api: Apiservices , private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.api.getproduct().subscribe({
      next: (data: any) => {
        this.coustomerList = data;
        console.log('Data loaded:', this.coustomerList);
        this.cd.detectChanges(); 
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }
}