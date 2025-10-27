import { Injectable, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from 'src/usuarios/usuario.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { successResponse, errorResponse } from '../common/response';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepo: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  // ------------------- REGISTER -------------------
  async register(data: Partial<Usuario>) {
    try {
      if (!data.nombre || !data.email || !data.password) {
        return errorResponse(
          'Faltan campos obligatorios (nombre, email, password)',
          'VALIDATION_ERROR',
          HttpStatus.BAD_REQUEST,
        );
      }

      const exists = await this.usuariosRepo.findOne({ where: { email: data.email } });
      if (exists) {
        return errorResponse('El correo ya está registrado', 'EMAIL_EXISTS', HttpStatus.CONFLICT);
      }

      const hashed = await bcrypt.hash(data.password, 10);
      const nuevo = this.usuariosRepo.create({
        ...data,
        password: hashed,
        rol: data.rol || 'encargado',
      });

      const saved = await this.usuariosRepo.save(nuevo);
      saved.password = null; // 👈 ya es permitido por el cambio en entidad

      return successResponse('Usuario registrado correctamente', saved);
    } catch (err) {
      console.error('Register Error:', err);
      return errorResponse('Error interno al registrar usuario', 'INTERNAL_ERROR', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ------------------- LOGIN -------------------
  async login(email: string, password: string) {
    try {
      if (!email || !password) {
        return errorResponse('Faltan credenciales (email, password)', 'VALIDATION_ERROR', HttpStatus.BAD_REQUEST);
      }

      const user = await this.usuariosRepo.findOne({ where: { email } });
      if (!user) {
        return errorResponse('Usuario no encontrado', 'USER_NOT_FOUND', HttpStatus.NOT_FOUND);
      }

      const match = await bcrypt.compare(password, user.password ?? '');
      if (!match) {
        return errorResponse('Contraseña incorrecta', 'INVALID_PASSWORD', HttpStatus.UNAUTHORIZED);
      }

      const tokens = await this.generateTokens(user);
      await this.updateRefreshToken(user.id, tokens.refreshToken);

      user.password = null;
      return successResponse('Login exitoso', { user, ...tokens });
    } catch (err) {
      console.error('Login Error:', err);
      return errorResponse('Error interno al iniciar sesión', 'INTERNAL_ERROR', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ------------------- REFRESH TOKEN -------------------
  async refreshToken(userId: number, token: string) {
    try {
      if (!userId || !token) {
        return errorResponse('Faltan parámetros (userId, refreshToken)', 'VALIDATION_ERROR', HttpStatus.BAD_REQUEST);
      }

      const user = await this.usuariosRepo.findOne({ where: { id: userId } });
      if (!user || !user.refreshToken) {
        return errorResponse('Usuario no encontrado o sin sesión activa', 'NO_SESSION', HttpStatus.UNAUTHORIZED);
      }

      const valid = await bcrypt.compare(token, user.refreshToken);
      if (!valid) {
        return errorResponse('Token inválido', 'INVALID_REFRESH', HttpStatus.UNAUTHORIZED);
      }

      const tokens = await this.generateTokens(user);
      await this.updateRefreshToken(user.id, tokens.refreshToken);

      return successResponse('Token refrescado correctamente', tokens);
    } catch (err) {
      console.error('Refresh Error:', err);
      return errorResponse('Error al refrescar token', 'INTERNAL_ERROR', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ------------------- LOGOUT -------------------
  async logout(userId: number) {
    try {
      await this.usuariosRepo.update(userId, { refreshToken: null });
      return successResponse('Sesión cerrada correctamente');
    } catch (err) {
      console.error('Logout Error:', err);
      return errorResponse('Error al cerrar sesión', 'INTERNAL_ERROR', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ------------------- ME -------------------
  async me(user: Usuario) {
    try {
      user.password = null;
      return successResponse('Datos del usuario autenticado', user);
    } catch (err) {
      return errorResponse('Error al obtener información del usuario', 'INTERNAL_ERROR', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // ------------------- HELPERS -------------------
  private async generateTokens(user: Usuario) {
    const payload = { sub: user.id, email: user.email, rol: user.rol };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET!,
      expiresIn: (process.env.JWT_EXPIRES_IN || '15m') as any, // 👈 fix tipado
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_REFRESH_SECRET!,
      expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN || '7d') as any, // 👈 fix tipado
    });

    return { accessToken, refreshToken };
  }

  private async updateRefreshToken(userId: number, token: string) {
    const hashedToken = await bcrypt.hash(token, 10);
    await this.usuariosRepo.update(userId, { refreshToken: hashedToken });
  }
}
