//BACKEND OF CODE

 "use server"

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

export async function addNote(formData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error("User not authenticated")
  }

  const title = formData.get('title')

  if (!title || title.trim() === '') {
    throw new Error('Title is required')
  }

  await supabase.from('notes').insert({
    title,
    user_id: user.id,
  })
}

