import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, map, catchError, throwError } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => ({
        message: data?.message || 'Operación exitosa',
        error: data?.error || null,
        payload: data?.payload ?? data,
      })),
      catchError((err) =>
        throwError(() => ({
          message: 'Error en la solicitud',
          error: err.message || 'INTERNAL_ERROR',
          payload: null,
        })),
      ),
    );
  }
}
