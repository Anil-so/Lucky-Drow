import { createAdminClient } from './supabase/admin';

/**
 * Audit Logger for Administrative Governance & Compliance
 */
export async function recordAuditLog({
  adminId = null,
  adminEmail = 'system@luckycrown.in',
  action,
  entity,
  entityId,
  oldValue = null,
  newValue = null,
  ipAddress = '127.0.0.1',
}) {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from('audit_logs').insert({
      admin_id: adminId,
      admin_email: adminEmail,
      action,
      entity,
      entity_id: String(entityId || ''),
      old_value: oldValue ? JSON.parse(JSON.stringify(oldValue)) : null,
      new_value: newValue ? JSON.parse(JSON.stringify(newValue)) : null,
      ip_address: ipAddress,
      timestamp: new Date().toISOString(),
    });

    if (error) {
      console.error('[AUDIT_LOG_ERROR] Failed to record audit log:', error.message);
    }
  } catch (err) {
    console.error('[AUDIT_LOG_EXCEPTION] Failed to log action:', err.message);
  }
}
