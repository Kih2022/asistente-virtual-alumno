import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private apiUrl = 'https://asistente-virtual-backend-production-405d.up.railway.app/api/progress';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getHeaders() {
    const token = this.authService.getToken();

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  getProgress() {
    return this.http.get(this.apiUrl, this.getHeaders());
  }

  updateStep(step: string) {
    return this.http.post(
      `${this.apiUrl}/step`,
      { step },
      this.getHeaders()
    );
  }

  resetProgress() {
    return this.http.post(
      `${this.apiUrl}/reset`,
      {},
      this.getHeaders()
    );
  }
}


