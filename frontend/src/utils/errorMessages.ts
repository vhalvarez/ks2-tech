import { ApiError } from "./errors";

/**
 * Mapea errores técnicos del backend a mensajes amigables para el usuario
 */
export const getErrorMessage = (error: unknown): string => {
  if (!(error instanceof ApiError)) {
    if (error instanceof Error) {
      return "Ocurrió un error inesperado. Por favor intenta de nuevo.";
    }
    return "Error de conexión. Verifica tu conexión a internet.";
  }

  const message = error.message.toLowerCase();

  // PRIMERO: Verificar mensajes específicos antes de los códigos de estado genéricos

  // Credenciales inválidas (login fallido)
  if (message.includes("invalid credentials") || message.includes("invalid email or password")) {
    return "Correo o contraseña incorrectos.";
  }

  // Email duplicado (común en registro)
  if (message.includes("email") && (message.includes("already exists") || message.includes("already in use"))) {
    return "Este correo electrónico ya está registrado.";
  }

  // Errores de validación específicos
  if (error.isValidationError()) {
    if (message.includes("email") && message.includes("format")) {
      return "El formato del correo electrónico no es válido.";
    }

    if (message.includes("password")) {
      return "La contraseña no cumple con los requisitos mínimos de seguridad.";
    }

    if (message.includes("seller not found")) {
      return "El vendedor seleccionado no existe.";
    }

    if (message.includes("seller is inactive")) {
      return "El vendedor seleccionado está inactivo.";
    }

    if (message.includes("price")) {
      return "El precio debe ser un valor positivo.";
    }

    if (message.includes("required")) {
      return "Todos los campos obligatorios deben estar completos.";
    }

    return "Los datos ingresados no son válidos. Por favor revisa la información.";
  }

  // Errores de no encontrado
  if (error.isNotFound()) {
    if (message.includes("user")) {
      return "Usuario no encontrado.";
    }

    if (message.includes("house") || message.includes("property")) {
      return "Propiedad no encontrada.";
    }

    return "El recurso solicitado no existe.";
  }

  // DESPUÉS: Códigos de estado genéricos (solo si no se detectó mensaje específico)

  // 401 - Token expirado o inválido (no credenciales de login)
  if (error.isUnauthorized()) {
    return "Tu sesión ha expirado. Por favor inicia sesión nuevamente.";
  }

  // 403 - Permisos insuficientes
  if (error.isForbidden()) {
    if (message.includes("cannot delete your own account")) {
      return "No puedes eliminar tu propia cuenta mientras estás conectado.";
    }
    return "No tienes permisos para realizar esta acción.";
  }

  // Errores del servidor
  if (error.isServerError()) {
    return "Error del servidor. Por favor intenta más tarde.";
  }

  // Mensaje genérico si no se puede categorizar
  return error.message || "Ocurrió un error. Por favor intenta de nuevo.";
};

/**
 * Mensajes de éxito para operaciones comunes
 */
export const SUCCESS_MESSAGES = {
  // Usuarios
  USER_CREATED: "Usuario creado exitosamente",
  USER_UPDATED: "Usuario actualizado correctamente",
  USER_DELETED: "Usuario eliminado exitosamente",

  // Propiedades
  HOUSE_CREATED: "Propiedad registrada exitosamente",
  HOUSE_UPDATED: "Propiedad actualizada correctamente",
  HOUSE_DELETED: "Propiedad eliminada exitosamente",

  // Autenticación
  LOGIN_SUCCESS: "¡Bienvenido de vuelta!",
  REGISTER_SUCCESS: "¡Cuenta creada exitosamente! Ahora puedes iniciar sesión.",
  LOGOUT_SUCCESS: "Sesión cerrada correctamente",
} as const;
