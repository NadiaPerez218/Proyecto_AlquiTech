export interface Usuario {
	id?: number;
	nombre: string;
	apellidos: string;
	email: string;
	telefono: string;
	dni: string;
	contrasena: string;
	rol: 'propietario'|'inquilino';
	
}

