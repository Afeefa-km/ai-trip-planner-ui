import { Component } from '@angular/core';
import { TripPlanRequest } from '../../models/trip-plan-request.model';
import { TripPlannerService } from '../../services/trip-planner.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  tripRequest : TripPlanRequest = {
    destination: '',
    startDate: '',
    numberOfDays: 1
  }

  isLoading = false;
  tripPlanResult: any;

  constructor(private tripPlannerService: TripPlannerService) {}

  searchTrip() {
    this.isLoading = true;
    this.tripPlannerService.createTripPlan(this.tripRequest)
    .subscribe({
      next: (response) => {
        this.tripPlanResult = response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error creating trip plan:', error);
        this.isLoading = false;
      }
    })
  }
}
