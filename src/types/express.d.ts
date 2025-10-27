import { Usuario } from '../usuarios/usuario.entity';

declare global {
  namespace Express {
    interface Request {
      user?: Usuario | any;
    }
  }
}
