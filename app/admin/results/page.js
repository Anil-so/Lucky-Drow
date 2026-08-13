'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { INITIAL_RESULTS } from '@/lib/demo-data';
import { useToast } from '@/context/ToastContext';
import { CheckSquare, Lock, ShieldCheck, FileText, ArrowRight, AlertTriangle } from 'lucide-react';

export default function AdminResultsPage() {
  const { addToast } = useToast();
  const [resultsList, setResultsList] = useState(INITIAL_RESULTS);
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftResult, setDraftResult] = useState({
    schemeTitle: 'Tier 1 Royal Crown Gold Draw',
    winningTicketNumber: 'LC-2026-008912',
    auditNotes: 'Verified against certified third-party draw audit certificate #AUD-2026-99',
  });

  const handlePublishWorkflow = (id, currentStatus) => {
    if (currentStatus === 'locked' || currentStatus === 'published') {
      addToast('ERROR: Published & Locked results cannot be modified by standard admins. Corrections require creating an audited correction record.', 'error');
      return;
    }

    setResultsList(
      resultsList.map((r) => (r.id === id ? { ...r, status: 'published' } : r))
    );
    addToast('Result stage advanced to PUBLISHED & LOCKED. Action logged in Audit Trail.', 'success');
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            AUDITED RESULT GOVERNANCE
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            RESULT WORKFLOW MANAGEMENT
          </h1>
          <p className="text-xs text-crown-muted mt-1 max-w-xl">
            Workflow: DRAFT ➔ REVIEW ➔ AUTHORISED ➔ PUBLISHED ➔ LOCKED. Zero manual random winner picker buttons exist.
          </p>
        </div>

        {/* Workflow Compliance Alert */}
        <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-amber-200 text-xs flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong>Strict Governance Protocol:</strong> Published results are permanently locked. Normal admins cannot alter published winning tickets. All modifications require an immutable audit trail.
          </div>
        </div>

        {/* Results List */}
        <div className="space-y-4">
          {resultsList.map((res) => (
            <div key={res.id} className="p-6 rounded-3xl bg-crown-card border border-crown-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold uppercase flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    STAGE: {res.status.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono font-bold text-yellow-200">
                    Winning Ticket: {res.winning_ticket_number}
                  </span>
                </div>
                <h3 className="font-bold text-white text-base">{res.scheme_title}</h3>
                <p className="text-xs text-crown-muted">{res.audit_notes}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePublishWorkflow(res.id, res.status)}
                  disabled={res.status === 'published' || res.status === 'locked'}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-crown-dark border border-crown-border text-crown-gold hover:bg-crown-gold/10 text-xs font-bold disabled:opacity-40"
                >
                  <Lock className="w-4 h-4" />
                  <span>{res.status === 'published' ? 'LOCKED (READ ONLY)' : 'PUBLISH & LOCK'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
