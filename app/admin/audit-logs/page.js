'use client';

import { AdminLayout } from '@/components/layout/AdminLayout';
import { INITIAL_AUDIT_LOGS } from '@/lib/demo-data';
import { ShieldAlert, Lock, Clock } from 'lucide-react';

export default function AdminAuditLogsPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            IMMUTABLE GOVERNANCE TRAIL
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            ADMIN AUDIT LOGS
          </h1>
          <p className="text-xs text-crown-muted mt-1">
            Tracks all administrative actions: scheme edits, status toggles, result publications, and role changes.
          </p>
        </div>

        <div className="space-y-3">
          {INITIAL_AUDIT_LOGS.map((log) => (
            <div key={log.id} className="p-5 rounded-2xl bg-crown-card border border-crown-border/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-crown-gold/20 text-crown-gold border border-crown-gold/40 text-[10px] font-bold">
                    {log.action}
                  </span>
                  <span className="text-gray-300 font-bold">{log.admin_email}</span>
                  <span className="text-crown-muted">IP: {log.ip_address}</span>
                </div>
                <p className="text-gray-300 font-sans text-xs">{log.notes}</p>
              </div>

              <div className="text-crown-muted text-[11px] font-sans shrink-0">
                {new Date(log.timestamp).toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
