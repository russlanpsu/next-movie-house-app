/** Полная сериализуемая информация об ошибке API */
export interface ApiErrorInfo {
  /** Краткое сообщение об ошибке */
  message: string
  /** Имя ошибки (напр. Error, FetchError, Error: ...) */
  name: string
  /** HTTP-статус ответа, если был */
  status?: number
  /** Текстовый статус ответа, если был */
  statusText?: string
  /** URL/endpoint, при котором произошла ошибка */
  url?: string
  /** HTTP-метод запроса */
  method?: string
  /** Тело ответа сервера (распарсено, если JSON) */
  body?: unknown
  /** Заголовки ответа (ключи в нижнем регистре) */
  headers?: Record<string, string>
  /** Стек вызовов (доступен на клиенте при développement-ошибках) */
  stack?: string
  /** Исходная причина (cause), если была */
  cause?: unknown
  /** Время возникновения ошибки (ISO 8601) */
  timestamp: string
}

/**
 * Преобразует любое пойманное значение ошибки в полный ApiErrorInfo.
 * Сохраняет сообщение, стек, HTTP-статус, тело ответа и прочие свойства,
 * чтобы информация об ошибке была полной и пригодной для отображения.
 *
 * Чистая функция — может вызываться как на сервере, так и на клиенте.
 */
export function serializeError(err: unknown): ApiErrorInfo {
  const timestamp = new Date().toISOString()

  const base: ApiErrorInfo = {
    name: 'Error',
    message: 'Неизвестная ошибка',
    timestamp,
  }

  if (err instanceof Error) {
    base.name = err.name || 'Error'
    base.message = err.message || 'Ошибка без сообщения'
    base.stack = err.stack
    if (err.cause !== undefined) {
      base.cause = err.cause
    }
  } else if (typeof err === 'string') {
    base.message = err
  } else if (err !== null && typeof err === 'object') {
    const obj = err as Record<string, unknown>
    if (typeof obj.message === 'string') base.message = obj.message
    if (typeof obj.name === 'string') base.name = obj.name
    if (typeof obj.status === 'number') base.status = obj.status
    else if (typeof obj.statusCode === 'number') base.status = obj.statusCode
    if (typeof obj.statusText === 'string') base.statusText = obj.statusText
    if (typeof obj.url === 'string') base.url = obj.url
    if (typeof obj.method === 'string') base.method = obj.method
    if (obj.body !== undefined) base.body = obj.body
    if (obj.data !== undefined && base.body === undefined) base.body = obj.data
    if (obj.response !== undefined && base.body === undefined) base.body = obj.response
    if (typeof obj.stack === 'string') base.stack = obj.stack
    if (obj.cause !== undefined) base.cause = obj.cause
    if (obj.headers && typeof obj.headers === 'object') {
      base.headers = Object.fromEntries(
        Object.entries(obj.headers as Record<string, unknown>).map(([k, v]) => [k, String(v)])
      )
    }
  }

  return base
}
