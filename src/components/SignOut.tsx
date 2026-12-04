'use client';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';

export function SignOut() {
  const router = useRouter();
  return (
    <button
      onClick={async () => { await supabaseBrowser().auth.signOut(); router.push('/'); router.refresh(); }}
      className="btn-ghost btn-sm"
    >
      <LogOut className="h-3.5 w-3.5" /> Sair
    </button>
  );
}
