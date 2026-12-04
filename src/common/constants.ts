import type { ValueOf } from './utils/validators.utils.ts';

// ========================================================================= //
//                    CONSTANTES DE LA APLICACIÓN (SIGRA)                    //
// ========================================================================= //
//
// Todas las constantes del backend viven en este archivo. Los módulos las
// importan desde aquí (`#src/common/constants.ts`); ningún otro archivo
// define catálogos, límites ni valores de configuración propios.
//
// La configuración que depende del entorno (variables de `.env`) NO está
// aquí: vive en `#src/common/env.constants.ts` (Env, NodeEnvs).
//

// ========================================================================= //
//                            CÓDIGOS DE ESTADO HTTP                         //
// ========================================================================= //

/**
 * Hypertext Transfer Protocol (HTTP) response status codes.
 *
 * This file was copied from here:
 * https://gist.github.com/scokmen/f813c904ef79022e84ab2409574d1b45
 */
export const HttpStatusCodes = {
  /**
   * The server has received the request headers and the client should proceed to send the request body
   * (in the case of a request for which a body needs to be sent; for example, a POST request).
   * Sending a large request body to a server after a request has been rejected for inappropriate headers would be inefficient.
   * To have a server check the request's headers, a client must send Expect: 100-continue as a header in its initial request
   * and receive a 100 Continue status code in response before sending the body. The response 417 Expectation Failed indicates the request should not be continued.
   */
  CONTINUE: 100,

  /**
   * The requester has asked the server to switch protocols and the server has agreed to do so.
   */
  SWITCHING_PROTOCOLS: 101,

  /**
   * A WebDAV request may contain many sub-requests involving file operations, requiring a long time to complete the request.
   * This code indicates that the server has received and is processing the request, but no response is available yet.
   * This prevents the client from timing out and assuming the request was lost.
   */
  PROCESSING: 102,

  /**
   * Standard response for successful HTTP requests.
   * The actual response will depend on the request method used.
   * In a GET request, the response will contain an entity corresponding to the requested resource.
   * In a POST request, the response will contain an entity describing or containing the result of the action.
   */
  OK: 200,

  /**
   * The request has been fulfilled, resulting in the creation of a new resource.
   */
  CREATED: 201,

  /**
   * The request has been accepted for processing, but the processing has not been completed.
   * The request might or might not be eventually acted upon, and may be disallowed when processing occurs.
   */
  ACCEPTED: 202,

  /**
   * SINCE HTTP/1.1
   * The server is a transforming proxy that received a 200 OK from its origin,
   * but is returning a modified version of the origin's response.
   */
  NON_AUTHORITATIVE_INFORMATION: 203,

  /**
   * The server successfully processed the request and is not returning any content.
   */
  NO_CONTENT: 204,

  /**
   * The server successfully processed the request, but is not returning any content.
   * Unlike a 204 response, this response requires that the requester reset the document view.
   */
  RESET_CONTENT: 205,

  /**
   * The server is delivering only part of the resource (byte serving) due to a range header sent by the client.
   * The range header is used by HTTP clients to enable resuming of interrupted downloads,
   * or split a download into multiple simultaneous streams.
   */
  PARTIAL_CONTENT: 206,

  /**
   * The message body that follows is an XML message and can contain a number of separate response codes,
   * depending on how many sub-requests were made.
   */
  MULTI_STATUS: 207,

  /**
   * The members of a DAV binding have already been enumerated in a preceding part of the (multistatus) response,
   * and are not being included again.
   */
  ALREADY_REPORTED: 208,

  /**
   * The server has fulfilled a request for the resource,
   * and the response is a representation of the result of one or more instance-manipulations applied to the current instance.
   */
  IM_USED: 226,

  /**
   * Indicates multiple options for the resource from which the client may choose (via agent-driven content negotiation).
   * For example, this code could be used to present multiple video format options,
   * to list files with different filename extensions, or to suggest word-sense disambiguation.
   */
  MULTIPLE_CHOICES: 300,

  /**
   * This and all future requests should be directed to the given URI.
   */
  MOVED_PERMANENTLY: 301,

  /**
   * This is an example of industry practice contradicting the standard.
   * The HTTP/1.0 specification (RFC 1945) required the client to perform a temporary redirect
   * (the original describing phrase was "Moved Temporarily"), but popular browsers implemented 302
   * with the functionality of a 303 See Other. Therefore, HTTP/1.1 added status codes 303 and 307
   * to distinguish between the two behaviours. However, some Web applications and frameworks
   * use the 302 status code as if it were the 303.
   */
  FOUND: 302,

  /**
   * SINCE HTTP/1.1
   * The response to the request can be found under another URI using a GET method.
   * When received in response to a POST (or PUT/DELETE), the client should presume that
   * the server has received the data and should issue a redirect with a separate GET message.
   */
  SEE_OTHER: 303,

  /**
   * Indicates that the resource has not been modified since the version specified by the request headers If-Modified-Since or If-None-Match.
   * In such case, there is no need to retransmit the resource since the client still has a previously-downloaded copy.
   */
  NOT_MODIFIED: 304,

  /**
   * SINCE HTTP/1.1
   * The requested resource is available only through a proxy, the address for which is provided in the response.
   * Many HTTP clients (such as Mozilla and Internet Explorer) do not correctly handle responses with this status code, primarily for security reasons.
   */
  USE_PROXY: 305,

  /**
   * No longer used. Originally meant "Subsequent requests should use the specified proxy."
   */
  SWITCH_PROXY: 306,

  /**
   * SINCE HTTP/1.1
   * In this case, the request should be repeated with another URI; however, future requests should still use the original URI.
   * In contrast to how 302 was historically implemented, the request method is not allowed to be changed when reissuing the original request.
   * For example, a POST request should be repeated using another POST request.
   */
  TEMPORARY_REDIRECT: 307,

  /**
   * The request and all future requests should be repeated using another URI.
   * 307 and 308 parallel the behaviors of 302 and 301, but do not allow the HTTP method to change.
   * So, for example, submitting a form to a permanently redirected resource may continue smoothly.
   */
  PERMANENT_REDIRECT: 308,

  /**
   * The server cannot or will not process the request due to an apparent client error
   * (e.g., malformed request syntax, too large size, invalid request message framing, or deceptive request routing).
   */
  BAD_REQUEST: 400,

  /**
   * Similar to 403 Forbidden, but specifically for use when authentication is required and has failed or has not yet
   * been provided. The response must include a WWW-Authenticate header field containing a challenge applicable to the
   * requested resource. See Basic access authentication and Digest access authentication. 401 semantically means
   * "unauthenticated",i.e. the user does not have the necessary credentials.
   */
  UNAUTHORIZED: 401,

  /**
   * Reserved for future use. The original intention was that this code might be used as part of some form of digital
   * cash or micro payment scheme, but that has not happened, and this code is not usually used.
   * Google Developers API uses this status if a particular developer has exceeded the daily limit on requests.
   */
  PAYMENT_REQUIRED: 402,

  /**
   * The request was valid, but the server is refusing action.
   * The user might not have the necessary permissions for a resource.
   */
  FORBIDDEN: 403,

  /**
   * The requested resource could not be found but may be available in the future.
   * Subsequent requests by the client are permissible.
   */
  NOT_FOUND: 404,

  /**
   * A request method is not supported for the requested resource;
   * for example, a GET request on a form that requires data to be presented via POST, or a PUT request on a read-only resource.
   */
  METHOD_NOT_ALLOWED: 405,

  /**
   * The requested resource is capable of generating only content not acceptable according to the Accept headers sent in the request.
   */
  NOT_ACCEPTABLE: 406,

  /**
   * The client must first authenticate itself with the proxy.
   */
  PROXY_AUTHENTICATION_REQUIRED: 407,

  /**
   * The server timed out waiting for the request.
   * According to HTTP specifications:
   * "The client did not produce a request within the time that the server was prepared to wait. The client MAY repeat the request without modifications at any later time."
   */
  REQUEST_TIMEOUT: 408,

  /**
   * Indicates that the request could not be processed because of conflict in the request,
   * such as an edit conflict between multiple simultaneous updates.
   */
  CONFLICT: 409,

  /**
   * Indicates that the resource requested is no longer available and will not be available again.
   * This should be used when a resource has been intentionally removed and the resource should be purged.
   * Upon receiving a 410 status code, the client should not request the resource in the future.
   * Clients such as search engines should remove the resource from their indices.
   * Most use cases do not require clients and search engines to purge the resource, and a "404 Not Found" may be used instead.
   */
  GONE: 410,

  /**
   * The request did not specify the length of its content, which is required by the requested resource.
   */
  LENGTH_REQUIRED: 411,

  /**
   * The server does not meet one of the preconditions that the requester put on the request.
   */
  PRECONDITION_FAILED: 412,

  /**
   * The request is larger than the server is willing or able to process. Previously called "Request Entity Too Large".
   */
  PAYLOAD_TOO_LARGE: 413,

  /**
   * The URI provided was too long for the server to process. Often the result of too much data being encoded as a query-string of a GET request,
   * in which case it should be converted to a POST request.
   * Called "Request-URI Too Long" previously.
   */
  URI_TOO_LONG: 414,

  /**
   * The request entity has a media type which the server or resource does not support.
   * For example, the client uploads an image as image/svg+xml, but the server requires that images use a different format.
   */
  UNSUPPORTED_MEDIA_TYPE: 415,

  /**
   * The client has asked for a portion of the file (byte serving), but the server cannot supply that portion.
   * For example, if the client asked for a part of the file that lies beyond the end of the file.
   * Called "Requested Range Not Satisfiable" previously.
   */
  RANGE_NOT_SATISFIABLE: 416,

  /**
   * The server cannot meet the requirements of the Expect request-header field.
   */
  EXPECTATION_FAILED: 417,

  /**
   * This code was defined in 1998 as one of the traditional IETF April Fools' jokes, in RFC 2324, Hyper Text Coffee Pot Control Protocol,
   * and is not expected to be implemented by actual HTTP servers. The RFC specifies this code should be returned by
   * teapots requested to brew coffee. This HTTP status is used as an Easter egg in some websites, including Google.com.
   */
  I_AM_A_TEAPOT: 418,

  /**
   * The request was directed at a server that is not able to produce a response (for example because a connection reuse).
   */
  MISDIRECTED_REQUEST: 421,

  /**
   * The request was well-formed but was unable to be followed due to semantic errors.
   */
  UNPROCESSABLE_ENTITY: 422,

  /**
   * The resource that is being accessed is locked.
   */
  LOCKED: 423,

  /**
   * The request failed due to failure of a previous request (e.g., a PROPPATCH).
   */
  FAILED_DEPENDENCY: 424,

  /**
   * The client should switch to a different protocol such as TLS/1.0, given in the Upgrade header field.
   */
  UPGRADE_REQUIRED: 426,

  /**
   * The origin server requires the request to be conditional.
   * Intended to prevent "the 'lost update' problem, where a client
   * GETs a resource's state, modifies it, and PUTs it back to the server,
   * when meanwhile a third party has modified the state on the server, leading to a conflict."
   */
  PRECONDITION_REQUIRED: 428,

  /**
   * The user has sent too many requests in a given amount of time. Intended for use with rate-limiting schemes.
   */
  TOO_MANY_REQUESTS: 429,

  /**
   * The server is unwilling to process the request because either an individual header field,
   * or all the header fields collectively, are too large.
   */
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,

  /**
   * A server operator has received a legal demand to deny access to a resource or to a set of resources
   * that includes the requested resource. The code 451 was chosen as a reference to the novel Fahrenheit 451.
   */
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,

  /**
   * A generic error message, given when an unexpected condition was encountered and no more specific message is suitable.
   */
  INTERNAL_SERVER_ERROR: 500,

  /**
   * The server either does not recognize the request method, or it lacks the ability to fulfill the request.
   * Usually this implies future availability (e.g., a new feature of a web-service API).
   */
  NOT_IMPLEMENTED: 501,

  /**
   * The server was acting as a gateway or proxy and received an invalid response from the upstream server.
   */
  BAD_GATEWAY: 502,

  /**
   * The server is currently unavailable (because it is overloaded or down for maintenance).
   * Generally, this is a temporary state.
   */
  SERVICE_UNAVAILABLE: 503,

  /**
   * The server was acting as a gateway or proxy and did not receive a timely response from the upstream server.
   */
  GATEWAY_TIMEOUT: 504,

  /**
   * The server does not support the HTTP protocol version used in the request
   */
  HTTP_VERSION_NOT_SUPPORTED: 505,

  /**
   * Transparent content negotiation for the request results in a circular reference.
   */
  VARIANT_ALSO_NEGOTIATES: 506,

  /**
   * The server is unable to store the representation needed to complete the request.
   */
  INSUFFICIENT_STORAGE: 507,

  /**
   * The server detected an infinite loop while processing the request.
   */
  LOOP_DETECTED: 508,

  /**
   * Further extensions to the request are required for the server to fulfill it.
   */
  NOT_EXTENDED: 510,

  /**
   * The client needs to authenticate to gain network access.
   * Intended for use by intercepting proxies used to control access to the network (e.g., "captive portals" used
   * to require agreement to Terms of Service before granting full Internet access via a Wi-Fi hotspot).
   */
  NETWORK_AUTHENTICATION_REQUIRED: 511,
} as const;

export type HttpStatusCodes = ValueOf<typeof HttpStatusCodes>;

// ========================================================================= //
//                             CÓDIGOS DE ERROR                              //
// ========================================================================= //

// ========================================================================= //
//                                 CONSTANTS                                 //
// ========================================================================= //

/**
 * Códigos de error de negocio (ContratoAPI-SIGRA, catálogo 4.3).
 *
 * `error.code` es el identificador estable que usa el frontend; nunca se
 * programa lógica contra el texto de `message`.
 */
export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTH_INVALID_CREDENTIALS: 'AUTH_INVALID_CREDENTIALS',
  AUTH_TOKEN_EXPIRED: 'AUTH_TOKEN_EXPIRED',
  AUTH_TOKEN_REVOKED: 'AUTH_TOKEN_REVOKED',
  AUTH_USER_INACTIVE: 'AUTH_USER_INACTIVE',
  FORBIDDEN_ROLE: 'FORBIDDEN_ROLE',
  FORBIDDEN_OWNERSHIP: 'FORBIDDEN_OWNERSHIP',
  FORBIDDEN_SUBJECT_ASSIGNMENT: 'FORBIDDEN_SUBJECT_ASSIGNMENT',
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  CONFLICT_UNIQUE: 'CONFLICT_UNIQUE',
  PERIOD_ALREADY_CURRENT: 'PERIOD_ALREADY_CURRENT',
  ASSIGNMENT_DUPLICATED: 'ASSIGNMENT_DUPLICATED',
  RESOURCE_HAS_DEPENDENCIES: 'RESOURCE_HAS_DEPENDENCIES',
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  FILE_TYPE_NOT_ALLOWED: 'FILE_TYPE_NOT_ALLOWED',
  VERSION_NOT_FOUND: 'VERSION_NOT_FOUND',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  // Fuera del catálogo 4.3: el contrato define el 400 y el 413 de forma
  // (4.2) pero no les asigna código de negocio. Pendiente de agregar al Doc.
  BAD_REQUEST: 'BAD_REQUEST',
  PAYLOAD_TOO_LARGE: 'PAYLOAD_TOO_LARGE',
} as const;

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes];

/** Estado HTTP de cada código de negocio (catálogo 4.3). */
export const ErrorCodeStatus: Record<ErrorCode, HttpStatusCodes> = {
  VALIDATION_ERROR: HttpStatusCodes.UNPROCESSABLE_ENTITY,
  AUTH_INVALID_CREDENTIALS: HttpStatusCodes.UNAUTHORIZED,
  AUTH_TOKEN_EXPIRED: HttpStatusCodes.UNAUTHORIZED,
  AUTH_TOKEN_REVOKED: HttpStatusCodes.UNAUTHORIZED,
  AUTH_USER_INACTIVE: HttpStatusCodes.FORBIDDEN,
  FORBIDDEN_ROLE: HttpStatusCodes.FORBIDDEN,
  FORBIDDEN_OWNERSHIP: HttpStatusCodes.FORBIDDEN,
  FORBIDDEN_SUBJECT_ASSIGNMENT: HttpStatusCodes.FORBIDDEN,
  RESOURCE_NOT_FOUND: HttpStatusCodes.NOT_FOUND,
  CONFLICT_UNIQUE: HttpStatusCodes.CONFLICT,
  PERIOD_ALREADY_CURRENT: HttpStatusCodes.CONFLICT,
  ASSIGNMENT_DUPLICATED: HttpStatusCodes.CONFLICT,
  RESOURCE_HAS_DEPENDENCIES: HttpStatusCodes.CONFLICT,
  FILE_TOO_LARGE: HttpStatusCodes.PAYLOAD_TOO_LARGE,
  FILE_TYPE_NOT_ALLOWED: HttpStatusCodes.UNSUPPORTED_MEDIA_TYPE,
  VERSION_NOT_FOUND: HttpStatusCodes.NOT_FOUND,
  RATE_LIMIT_EXCEEDED: HttpStatusCodes.TOO_MANY_REQUESTS,
  INTERNAL_ERROR: HttpStatusCodes.INTERNAL_SERVER_ERROR,
  BAD_REQUEST: HttpStatusCodes.BAD_REQUEST,
  PAYLOAD_TOO_LARGE: HttpStatusCodes.PAYLOAD_TOO_LARGE,
};

// ========================================================================= //
//                                   RUTAS                                   //
// ========================================================================= //

// ========================================================================= //
//                                   TYPES                                   //
// ========================================================================= //

type HttpVerb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

// ========================================================================= //
//                                 FUNCTIONS                                 //
// ========================================================================= //

/**
 * `ep` stands for "Endpoint"
 */
export function ep<V extends HttpVerb>(base: string, path: string, verb: V) {
  const template = `${base}${path}`;
  return {
    PATH: path,
    FULL_PATH: template,
    VERB: verb,
    DISPLAY: `<${verb}>${template}`,
  } as const;
}

/**
 * `pp` stands for path params
 */
export function pp(param: string | number | boolean): string {
  return encodeURIComponent(param);
}

// ========================================================================= //
//                                   CONSTANTS                               //
// ========================================================================= //

const BASE = '/api/v1'; // Prefijo versionado (contrato 3.1)

const USERS_BASE = '/users';
const USERS = BASE + USERS_BASE;

const AUTH_BASE = '/auth';
const AUTH = BASE + AUTH_BASE;

const ROLES_BASE = '/roles';
const ROLES = BASE + ROLES_BASE;
const roleById = (id: string | number) => `${ROLES}/${pp(id)}`;

const userById = (id: string | number) => `${USERS}/${pp(id)}`;

const INSTITUTES_BASE = '/institutes';
const INSTITUTES = BASE + INSTITUTES_BASE;
const instituteById = (id: string | number) => `${INSTITUTES}/${pp(id)}`;

const CAREERS_BASE = '/careers';
const CAREERS = BASE + CAREERS_BASE;
const careerById = (id: string | number) => `${CAREERS}/${pp(id)}`;

const ACADEMIC_PERIODS_BASE = '/academic-periods';
const ACADEMIC_PERIODS = BASE + ACADEMIC_PERIODS_BASE;
const academicPeriodById = (id: string | number) =>
  `${ACADEMIC_PERIODS}/${pp(id)}`;
const setCurrentPeriod = (id: string | number) =>
  `${academicPeriodById(id)}/set-current`;

const SUBJECTS_BASE = '/subjects';
const SUBJECTS = BASE + SUBJECTS_BASE;
const subjectById = (id: string | number) => `${SUBJECTS}/${pp(id)}`;

const SUBJECT_ASSIGNMENTS_BASE = '/subject-assignments';
const SUBJECT_ASSIGNMENTS = BASE + SUBJECT_ASSIGNMENTS_BASE;
const subjectAssignmentById = (id: string | number) =>
  `${SUBJECT_ASSIGNMENTS}/${pp(id)}`;

const MATERIALS_BASE = '/materials';
const MATERIALS = BASE + MATERIALS_BASE;
const materialById = (id: string | number) => `${MATERIALS}/${pp(id)}`;
const materialDownload = (id: string | number) =>
  `${materialById(id)}/download`;
const materialVersions = (id: string | number) =>
  `${materialById(id)}/versions`;
const materialVersionByNumber = (
  id: string | number,
  versionNumber: string | number,
) => `${materialVersions(id)}/${pp(versionNumber)}`;
const materialVersionDownload = (
  id: string | number,
  versionNumber: string | number,
) => `${materialVersionByNumber(id, versionNumber)}/download`;

const AUDIT_BASE = '/audit-logs';
const AUDIT = BASE + AUDIT_BASE;
const auditLogById = (id: string | number) => `${AUDIT}/${pp(id)}`;

const DASHBOARD_BASE = '/dashboard';
const DASHBOARD = BASE + DASHBOARD_BASE;

const Paths = {
  PATH: BASE,

  // Salud (6.9.3) y documentación OpenAPI
  Health: ep(BASE, '/health', 'GET'),
  Docs: {
    PATH: '/docs',
    FULL_PATH: `${BASE}/docs`,
    JSON: `${BASE}/docs.json`,
  },

  // Módulo 1: Autenticación y Sesión (6.1) — pendiente (BE #5)
  Auth: {
    PATH: AUTH_BASE,
    Register: ep(AUTH, '/register', 'POST'),
    Login: ep(AUTH, '/login', 'POST'),
    Logout: ep(AUTH, '/logout', 'POST'),
    Refresh: ep(AUTH, '/refresh', 'POST'),
    Me: ep(AUTH, '/me', 'GET'),
    ChangePassword: ep(AUTH, '/me/password', 'PATCH'),
  },

  // Módulo 2: Usuarios (6.2)
  Users: {
    PATH: USERS_BASE,
    Get: ep(USERS, '', 'GET'), // 6.2.1 Listar
    Add: ep(USERS, '', 'POST'), // 6.2.2 Crear
    GetOne: { ...ep(USERS, '/:id', 'GET'), format: userById }, // 6.2.3
    Update: { ...ep(USERS, '/:id', 'PATCH'), format: userById }, // 6.2.4
    Delete: { ...ep(USERS, '/:id', 'DELETE'), format: userById }, // 6.2.5
  },

  // Módulo 2: Roles (6.2.6–6.2.7)
  Roles: {
    PATH: ROLES_BASE,
    Get: ep(ROLES, '', 'GET'), // 6.2.6 Listar
    GetOne: { ...ep(ROLES, '/:id', 'GET'), format: roleById }, // 6.2.7 Obtener
  },

  // Módulo 3: Institutos (6.3)
  Institutes: {
    PATH: INSTITUTES_BASE,
    Get: ep(INSTITUTES, '', 'GET'),
    Add: ep(INSTITUTES, '', 'POST'),
    GetOne: { ...ep(INSTITUTES, '/:id', 'GET'), format: instituteById },
    Update: { ...ep(INSTITUTES, '/:id', 'PATCH'), format: instituteById },
    Delete: { ...ep(INSTITUTES, '/:id', 'DELETE'), format: instituteById },
  },

  // Módulo 4: Carreras (6.4)
  Careers: {
    PATH: CAREERS_BASE,
    Get: ep(CAREERS, '', 'GET'),
    Add: ep(CAREERS, '', 'POST'),
    GetOne: { ...ep(CAREERS, '/:id', 'GET'), format: careerById },
    Update: { ...ep(CAREERS, '/:id', 'PATCH'), format: careerById },
    Delete: { ...ep(CAREERS, '/:id', 'DELETE'), format: careerById },
  },

  // Módulo 5: Periodos académicos (6.5)
  AcademicPeriods: {
    PATH: ACADEMIC_PERIODS_BASE,
    Get: ep(ACADEMIC_PERIODS, '', 'GET'), // 6.5.1 Listar
    Add: ep(ACADEMIC_PERIODS, '', 'POST'), // 6.5.2 Crear
    Current: ep(ACADEMIC_PERIODS, '/current', 'GET'), // 6.5.3 Vigente
    GetOne: {
      ...ep(ACADEMIC_PERIODS, '/:id', 'GET'),
      format: academicPeriodById,
    }, // 6.5.4
    Update: {
      ...ep(ACADEMIC_PERIODS, '/:id', 'PATCH'),
      format: academicPeriodById,
    }, // 6.5.5
    SetCurrent: {
      ...ep(ACADEMIC_PERIODS, '/:id/set-current', 'PATCH'),
      format: setCurrentPeriod,
    }, // 6.5.6
    Delete: {
      ...ep(ACADEMIC_PERIODS, '/:id', 'DELETE'),
      format: academicPeriodById,
    }, // 6.5.7
  },

  // Módulo 6: Materias (6.6)
  Subjects: {
    PATH: SUBJECTS_BASE,
    Get: ep(SUBJECTS, '', 'GET'), // 6.6.1 Listar
    Add: ep(SUBJECTS, '', 'POST'), // 6.6.2 Crear
    GetOne: { ...ep(SUBJECTS, '/:id', 'GET'), format: subjectById }, // 6.6.3
    Update: { ...ep(SUBJECTS, '/:id', 'PATCH'), format: subjectById }, // 6.6.4
    Delete: { ...ep(SUBJECTS, '/:id', 'DELETE'), format: subjectById }, // 6.6.5
  },

  // Módulo 7: Asignaciones de carga académica (6.7)
  SubjectAssignments: {
    PATH: SUBJECT_ASSIGNMENTS_BASE,
    Get: ep(SUBJECT_ASSIGNMENTS, '', 'GET'), // 6.7.1 Listar
    Add: ep(SUBJECT_ASSIGNMENTS, '', 'POST'), // 6.7.2 Crear
    GetOne: {
      ...ep(SUBJECT_ASSIGNMENTS, '/:id', 'GET'),
      format: subjectAssignmentById,
    }, // 6.7.3
    Delete: {
      ...ep(SUBJECT_ASSIGNMENTS, '/:id', 'DELETE'),
      format: subjectAssignmentById,
    }, // 6.7.4
  },

  // Módulo 8: Materiales y versiones (6.8)
  Materials: {
    PATH: MATERIALS_BASE,
    Get: ep(MATERIALS, '', 'GET'), // 6.8.1 Listar y buscar
    Add: ep(MATERIALS, '', 'POST'), // 6.8.2 Crear con versión 1
    GetOne: { ...ep(MATERIALS, '/:id', 'GET'), format: materialById }, // 6.8.3
    Update: { ...ep(MATERIALS, '/:id', 'PATCH'), format: materialById }, // 6.8.4
    Delete: { ...ep(MATERIALS, '/:id', 'DELETE'), format: materialById }, // 6.8.5
    Download: {
      ...ep(MATERIALS, '/:id/download', 'GET'),
      format: materialDownload,
    }, // 6.8.6
    Versions: {
      ...ep(MATERIALS, '/:id/versions', 'GET'),
      format: materialVersions,
    }, // 6.8.7
    AddVersion: {
      ...ep(MATERIALS, '/:id/versions', 'POST'),
      format: materialVersions,
    }, // 6.8.8
    GetVersion: {
      ...ep(MATERIALS, '/:id/versions/:versionNumber', 'GET'),
      format: materialVersionByNumber,
    }, // 6.8.9
    DownloadVersion: {
      ...ep(MATERIALS, '/:id/versions/:versionNumber/download', 'GET'),
      format: materialVersionDownload,
    }, // 6.8.10
  },

  // Módulo 9: Auditoría (6.9.1–6.9.2)
  AuditLogs: {
    PATH: AUDIT_BASE,
    Get: ep(AUDIT, '', 'GET'), // 6.9.1 Listar
    GetOne: { ...ep(AUDIT, '/:id', 'GET'), format: auditLogById }, // 6.9.2
  },

  // Módulo 10: Dashboard (6.10)
  Dashboard: {
    PATH: DASHBOARD_BASE,
    Summary: ep(DASHBOARD, '/summary', 'GET'), // 6.10.1
  },
} as const;

export default Paths;

// ========================================================================= //
//                                 VALIDACIÓN                                //
// ========================================================================= //

/**
 * Mensajes de validación compartidos (contrato 5.2 y actualización del
 * 2026-11-18). El frontend aplica exactamente las mismas en
 * `src/utils/validaciones.ts`.
 */
export const Messages = {
  REQUIRED: 'Este campo es obligatorio.',
  STRING: 'Debe ser un texto.',
  INTEGER: 'Debe ser un número entero.',
  POSITIVE_INTEGER: 'Debe ser un número entero mayor que 0.',
  BOOLEAN: 'Debe ser true o false.',
  EMAIL: 'El correo no tiene un formato válido.',
  ONLY_LETTERS:
    'Solo se permiten letras (acentos, ñ y ü) y espacios simples, sin números, guiones ni apóstrofos.',
  PASSWORD:
    'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.',
  maxLength: (max: number) => `Debe tener como máximo ${max} caracteres.`,
} as const;

/** Letras (incluidos acentos, ñ y ü) separadas por un solo espacio. */
export const NAME_REGEX =
  /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+( [A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)*$/;

/** Al menos una mayúscula, una minúscula, un número y un símbolo. */
export const PASSWORD_RULES = [
  /[A-ZÁÉÍÓÚÑÜ]/,
  /[a-záéíóúñü]/,
  /[0-9]/,
  /[^A-Za-z0-9]/,
];
export const PASSWORD_MIN_LENGTH = 8;

/** Mayor entero de 32 bits con signo (límite de los id en la BD). */
export const MAX_INT32 = 2147483647;

// ========================================================================= //
//                                 PAGINACIÓN                                //
// ========================================================================= //

/** Valores por defecto de ListQueryRequest (contrato 3.3 y 5.5.15). */
export const PAGE_DEFAULT = 1;
export const LIMIT_DEFAULT = 20;
export const LIMIT_MAX = 100;

// ========================================================================= //
//                                 RESPUESTAS                                //
// ========================================================================= //

/** Mensajes por defecto de la envoltura `{ success, message, data }`. */
export const DefaultMessages = {
  OK: 'Operación completada correctamente.',
  CREATED: 'Recurso creado correctamente.',
  LIST: 'Resultados obtenidos correctamente.',
  DELETED: 'Recurso eliminado correctamente.',
} as const;

// ========================================================================= //
//                           CATÁLOGOS DE DOMINIO                            //
// ========================================================================= //

// 5.3 MaterialType
export const MATERIAL_TYPES = [
  'PLANEACION',
  'TEMARIO',
  'APUNTE',
  'DIAPOSITIVA',
  'PRACTICA',
  'EVALUACION',
  'OTRO',
] as const;
export type MaterialType = (typeof MATERIAL_TYPES)[number];

// 5.3 MaterialVisibility
export const MATERIAL_VISIBILITIES = [
  'ESTUDIANTES_Y_DOCENTES',
  'SOLO_DOCENTES',
] as const;
export type MaterialVisibility = (typeof MATERIAL_VISIBILITIES)[number];

/** Visibilidad por defecto al crear un material (5.5.12). */
export const DEFAULT_MATERIAL_VISIBILITY: MaterialVisibility =
  'ESTUDIANTES_Y_DOCENTES';

/** Materiales recientes que muestra el resumen del dashboard (6.10.1). */
export const RECENT_MATERIALS_LIMIT = 5;

/** Roles del sistema (catálogo de la tabla `roles`). */
export const RoleNames = ['ADMIN', 'DOCENTE', 'ESTUDIANTE'] as const;
export type RoleName = (typeof RoleNames)[number];

/** Roles que pueden registrarse por su cuenta (5.5.2). */
export const REGISTERABLE_ROLES = ['ESTUDIANTE', 'DOCENTE'] as const;

/**
 * Acciones de auditoría (contrato 5.1.10 y 6.9). Cada módulo agrega aquí las
 * suyas (p. ej. altas y bajas de catálogos) y llama a `AuditService.record`.
 */
export const AuditActions = {
  USER_CREATED: 'USER_CREATED',
  USER_REGISTERED: 'USER_REGISTERED',
  USER_UPDATED: 'USER_UPDATED',
  USER_DELETED: 'USER_DELETED',
  MATERIAL_UPLOADED: 'MATERIAL_UPLOADED',
  MATERIAL_VERSIONED: 'MATERIAL_VERSIONED',
  PLANEACION_VERSIONED: 'PLANEACION_VERSIONED',
} as const;
export type AuditAction = (typeof AuditActions)[keyof typeof AuditActions];

// ========================================================================= //
//                                 AUDITORÍA                                 //
// ========================================================================= //

/** Cola durable de eventos de auditoría (contrato 2.2 y 6.9). */
export const AUDIT_QUEUE = 'sigra.audit';

/**
 * Sufijo de acción que genera el middleware de auditoría por método HTTP:
 * `<ENTIDAD>_CREATED | _UPDATED | _DELETED` (p. ej. USER_CREATED).
 */
export const AUDIT_MUTATION_ACTIONS: Record<string, string> = {
  POST: 'CREATED',
  PUT: 'UPDATED',
  PATCH: 'UPDATED',
  DELETE: 'DELETED',
};

/**
 * Prefijos que no son mutaciones de una entidad (sesiones, tokens). Si una
 * de estas rutas quiere auditar algo, lo pide con `res.locals.audit`.
 */
export const AUDIT_EXCLUDED_PREFIXES = [`${Paths.PATH}${Paths.Auth.PATH}`];

/** Llaves que nunca se guardan en `metadata` (contrato 5.4.11). */
export const FORBIDDEN_METADATA_KEY =
  /pass(word)?|hash|token|secret|authorization|cookie|content|file(data|content)/i;

/** Reintento del consumidor de auditoría (ms) y prefetch de RabbitMQ. */
export const AUDIT_CONSUMER_RETRY_MS = 5000;
export const AUDIT_CONSUMER_PREFETCH = 10;

// ========================================================================= //
//                                  ARCHIVOS                                 //
// ========================================================================= //

/** Tamaño máximo del contrato 5.3: 25 MB. */
export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

/** Largo máximo del nombre de archivo que se muestra en la descarga. */
export const MAX_FILE_NAME_LENGTH = 255;

/** Extensión → MIME detectado. Deben coincidir (contrato 5.3). */
export const ALLOWED_FILE_TYPES: Readonly<Record<string, string>> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx':
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx':
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};

// ========================================================================= //
//                              TOKENS Y SESIÓN                              //
// ========================================================================= //

/** Duración del token de acceso (60 minutos en segundos). */
export const ACCESS_TOKEN_EXPIRES_IN = 3600;
export const ACCESS_TOKEN_TTL = '60m';
export const REFRESH_TOKEN_TTL = '7d';
export const REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60;

/** Prefijos de las llaves de tokens en Redis. */
export const REDIS_REFRESH_TOKEN_PREFIX = 'refresh:';
export const REDIS_BLACKLIST_PREFIX = 'blacklist:';

/** Esquema de autenticación `Authorization: Bearer <token>` (contrato 2.1). */
export const AUTH_BEARER_SCHEME = 'Bearer';

// ========================================================================= //
//                                 CONTRASEÑAS                               //
// ========================================================================= //

/** Parámetros del hash scrypt (contrato 2.1). */
export const SCRYPT_KEY_LENGTH = 64;
export const SCRYPT_SALT_LENGTH = 16;
export const SCRYPT_HASH_PREFIX = 'scrypt';

// ========================================================================= //
//                                 RATE LIMIT                                //
// ========================================================================= //

/** Ventana de los limitadores por IP (15 minutos). */
export const RATE_LIMIT_WINDOW_SECONDS = 15 * 60;
/** 10 req / 15 min por IP + email (para login y register). */
export const AUTH_RATE_LIMIT_MAX_REQUESTS = 10;
/** 60 req / 15 min por IP (para refresh). */
export const REFRESH_RATE_LIMIT_MAX_REQUESTS = 60;
/** Prefijo de las llaves del limitador en Redis. */
export const RATE_LIMIT_KEY_PREFIX = 'ratelimit';

// ========================================================================= //
//                                 REQUEST ID                                //
// ========================================================================= //

/** Cabecera de correlación (contrato 2.4). */
export const REQUEST_ID_HEADER = 'X-Request-Id';
export const REQUEST_ID_MAX_LENGTH = 128;
export const REQUEST_ID_SAFE_PATTERN = /^[A-Za-z0-9._-]+$/;

// ========================================================================= //
//                               SALUD Y VERSIÓN                             //
// ========================================================================= //

/** Versión de la API que reporta /health (contrato 5.4.12). */
export const API_VERSION = '1.2.0';
/** Tiempo máximo de cada comprobación del healthcheck (ms). */
export const HEALTH_CHECK_TIMEOUT_MS = 2000;

// ========================================================================= //
//                        MENSAJES DE RESPUESTA POR MÓDULO                   //
// ========================================================================= //
// Mensajes de éxito y de error que devuelven los servicios y usan los
// routers al responder. Cada objeto es el catálogo de su módulo.
//

export const AcademicPeriodMessages = {
  LISTED: 'Periodos académicos obtenidos correctamente.',
  CREATED: 'Periodo académico creado correctamente.',
  FOUND: 'Periodo académico obtenido correctamente.',
  CURRENT_FOUND: 'Periodo vigente obtenido correctamente.',
  UPDATED: 'Periodo académico actualizado correctamente.',
  SET_CURRENT: 'Periodo académico fijado como vigente correctamente.',
  DELETED: 'Periodo académico eliminado correctamente.',
  NOT_FOUND: 'El periodo académico no existe.',
  NO_CURRENT: 'No hay un periodo académico fijado como vigente.',
  CODE_TAKEN: 'El código de periodo ya está registrado.',
  INVALID_DATES: 'endDate debe ser posterior a startDate.',
  ALREADY_CURRENT: 'El periodo académico ya está fijado como vigente.',
  HAS_DEPENDENCIES:
    'No se puede eliminar el periodo porque tiene asignaciones o materiales asociados.',
} as const;

export const AuditMessages = {
  LISTED: 'Eventos de auditoría obtenidos correctamente.',
  FOUND: 'Evento de auditoría obtenido correctamente.',
  NOT_FOUND: 'El evento de auditoría no existe.',
} as const;

export const AuthMessages = {
  REGISTERED_ACTIVE: 'Registro completado correctamente.',
  REGISTERED_PENDING:
    'Registro completado. Tu cuenta de docente queda pendiente de activación por un administrador.',
  LOGGED_IN: 'Inicio de sesión exitoso.',
  LOGGED_OUT: 'Sesión cerrada correctamente.',
  REFRESHED: 'Token renovado correctamente.',
  ME: 'Perfil obtenido correctamente.',
  PASSWORD_CHANGED: 'Contraseña actualizada correctamente.',
  INVALID_CREDENTIALS: 'Correo o contraseña incorrectos.',
  USER_INACTIVE:
    'Tu cuenta está inactiva o pendiente de activación por un administrador.',
  INVALID_REFRESH: 'El refresh token es inválido o ha expirado.',
  REVOKED_REFRESH: 'El refresh token ya fue utilizado o revocado.',
  WRONG_CURRENT_PASSWORD: 'La contraseña actual es incorrecta.',
  EMAIL_TAKEN: 'El correo ya está registrado.',
  INSTITUTIONAL_ID_TAKEN:
    'El identificador institucional ya está registrado en este instituto.',
  ROLE_NOT_FOUND: 'El rol no existe en el catálogo.',
  INSTITUTE_NOT_FOUND: 'El instituto no existe.',
  CAREER_NOT_FOUND: 'La carrera no existe en el instituto seleccionado.',
} as const;

export const CareerMessages = {
  LISTED: 'Carreras obtenidas correctamente.',
  CREATED: 'Carrera creada correctamente.',
  FOUND: 'Carrera obtenida correctamente.',
  UPDATED: 'Carrera actualizada correctamente.',
  DELETED: 'Carrera eliminada correctamente.',
  NOT_FOUND: 'La carrera no existe.',
  INSTITUTE_NOT_FOUND: 'El instituto especificado no existe.',
  CODE_TAKEN: 'El código curricular ya está registrado en este instituto.',
  HAS_DEPENDENCIES:
    'No se puede eliminar la carrera porque tiene materias o usuarios asociados.',
} as const;

export const DashboardMessages = {
  SUMMARY: 'Resumen del dashboard obtenido correctamente.',
} as const;

export const InstituteMessages = {
  LISTED: 'Institutos obtenidos correctamente.',
  CREATED: 'Instituto creado correctamente.',
  FOUND: 'Instituto obtenido correctamente.',
  UPDATED: 'Instituto actualizado correctamente.',
  DELETED: 'Instituto eliminado correctamente.',
  NOT_FOUND: 'El instituto no existe.',
  CODE_TAKEN: 'El código de instituto ya está registrado.',
  HAS_DEPENDENCIES:
    'No se puede eliminar el instituto porque tiene carreras o usuarios asociados.',
} as const;

export const MaterialMessages = {
  LISTED: 'Materiales obtenidos correctamente.',
  CREATED: 'Material creado correctamente.',
  FOUND: 'Material obtenido correctamente.',
  UPDATED: 'Material actualizado correctamente.',
  DELETED: 'Material eliminado correctamente.',
  VERSIONS_LISTED: 'Versiones obtenidas correctamente.',
  VERSION_CREATED: 'Versión creada correctamente.',
  VERSION_FOUND: 'Versión obtenida correctamente.',
  NOT_FOUND: 'El material no existe o no está disponible para tu rol.',
  VERSION_NOT_FOUND: 'Esa versión no existe en este material.',
  SUBJECT_NOT_FOUND: 'La materia especificada no existe.',
  PERIOD_NOT_FOUND: 'El periodo académico especificado no existe.',
  FORBIDDEN_ROLE: 'No tienes permisos para esta operación sobre materiales.',
  FORBIDDEN_OWNERSHIP: 'No tienes permisos para modificar un material ajeno.',
  FORBIDDEN_SUBJECT_ASSIGNMENT:
    'No tienes una asignación vigente para la materia de este material.',
  FILE_REQUIRED: 'El campo de archivo `file` es obligatorio.',
} as const;

export const RoleMessages = {
  LISTED: 'Roles obtenidos correctamente.',
  FOUND: 'Rol obtenido correctamente.',
  NOT_FOUND: 'El rol no existe.',
} as const;

export const SubjectAssignmentMessages = {
  LISTED: 'Asignaciones obtenidas correctamente.',
  CREATED: 'Asignación creada correctamente.',
  FOUND: 'Asignación obtenida correctamente.',
  DELETED: 'Asignación eliminada correctamente.',
  NOT_FOUND: 'La asignación no existe.',
  SUBJECT_NOT_FOUND: 'La materia especificada no existe.',
  PERIOD_NOT_FOUND: 'El periodo académico especificado no existe.',
  TEACHER_INVALID:
    'teacherId debe corresponder a un usuario activo con rol DOCENTE.',
  DUPLICATED:
    'Ya existe una asignación con esa materia, docente, periodo y grupo.',
  FORBIDDEN_ROLE:
    'No tienes permisos para acceder a las asignaciones de carga académica.',
  FORBIDDEN_OWNERSHIP:
    'No tienes permisos para ver una asignación de otro docente.',
} as const;

export const SubjectMessages = {
  LISTED: 'Materias obtenidas correctamente.',
  CREATED: 'Materia creada correctamente.',
  FOUND: 'Materia obtenida correctamente.',
  UPDATED: 'Materia actualizada correctamente.',
  DELETED: 'Materia eliminada correctamente.',
  NOT_FOUND: 'La materia no existe.',
  CAREER_NOT_FOUND: 'La carrera especificada no existe.',
  CODE_TAKEN: 'El código de materia ya está registrado en esta carrera.',
  HAS_DEPENDENCIES:
    'No se puede eliminar la materia porque tiene asignaciones o materiales asociados.',
} as const;

export const UserMessages = {
  LISTED: 'Usuarios obtenidos correctamente.',
  CREATED: 'Usuario creado correctamente.',
  FOUND: 'Usuario obtenido correctamente.',
  UPDATED: 'Usuario actualizado correctamente.',
  DELETED: 'Usuario eliminado correctamente.',
  NOT_FOUND: 'El usuario no existe.',
  EMAIL_TAKEN: 'El correo ya está registrado.',
  INSTITUTIONAL_ID_TAKEN:
    'El identificador institucional ya está registrado en este instituto.',
  ROLE_NOT_FOUND: 'El rol no existe en el catálogo.',
  INSTITUTE_NOT_FOUND: 'El instituto no existe.',
  CAREER_NOT_FOUND: 'La carrera no existe en el instituto del usuario.',
  CAREER_REQUIRED: 'La carrera es obligatoria para DOCENTE y ESTUDIANTE.',
  LAST_ADMIN:
    'No se puede eliminar al último administrador activo del sistema.',
} as const;
