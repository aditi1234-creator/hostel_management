
'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

/* ---------------- LOGOUT ACTION ---------------- */
export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}

/* -------- OPTIONAL: SAVE HOSTEL FORM DATA ------- */
/* Use this only if you later want to store data */
export async function addHostelApplication(formData) {
  const supabase = await createClient();

  const name = formData.get('name');
  const percentage = Number(formData.get('percentage'));

  const category =
    percentage > 80 ? 'Hostel Scholar' : 'Hostel Avg Scholar';

  const { error } = await supabase
    .from('hostel_applications')
    .insert([
      {
        name,
        percentage,
        category,
      },
    ]);

  if (error) {
    throw new Error(error.message);
  }

  redirect('/dashboard');
}
