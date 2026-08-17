import { AppError, ErrorCode } from '../../lib/errors.js'

export class AuditLogAppendOnlyError extends AppError {
  constructor(
    message = 'Audit log entries are append-only and cannot be modified or deleted without explicit reset authorization.',
  ) {
    super(message, ErrorCode.FORBIDDEN)
  }
}
