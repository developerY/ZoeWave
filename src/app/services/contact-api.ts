import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface ContactRequestDto {
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
  website?: string;
}

export interface ContactResponseDto {
  ok: boolean;
  messageId?: string | null;
  from?: string;
  to?: string;
  provider?: string;
  error?: string;
  code?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactApi {
  private readonly http = inject(HttpClient);

  async sendInquiry(payload: ContactRequestDto): Promise<ContactResponseDto> {
    try {
      const response = await firstValueFrom(
        this.http.post<ContactResponseDto>('/api/contact', payload),
      );
      return response;
    } catch (err: unknown) {
      if (err instanceof HttpErrorResponse) {
        const body = err.error as Partial<ContactResponseDto> | null;
        if (body && typeof body.error === 'string' && body.error.trim().length > 0) {
          return {
            ok: false,
            error: body.error,
            code: body.code,
          };
        }
        return {
          ok: false,
          error: `Unable to send inquiry (HTTP ${err.status || 'network error'}). Please try again.`,
        };
      }
      return {
        ok: false,
        error: 'An unexpected network error occurred while sending your inquiry.',
      };
    }
  }
}
