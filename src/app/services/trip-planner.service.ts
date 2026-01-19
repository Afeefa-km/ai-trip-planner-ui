import { Injectable } from "@angular/core";
import { TripPlanRequest } from "../models/trip-plan-request.model";
import { Observable } from "rxjs";
import { HttpClient } from "@angular/common/http";


@Injectable({
    providedIn: 'root'
})

export class TripPlannerService {
    private apiUrl = 'https://localhost:7298/api/trip-planner/generate';

    constructor(private http: HttpClient) { }

    createTripPlan(request: TripPlanRequest): Observable<any> {
        return this.http.post<any>(this.apiUrl, request);
    }
}
