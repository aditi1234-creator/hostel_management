//FRONTEND OF CODE
/*
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { logout, addNote } from './actions'

export default async function Dashboard() {
  const supabase = await createClient()

  // Step 1: Get user
  const { data: { user }, error } = await supabase.auth.getUser()

  // Step 2: Redirect if not logged in
  if (error || !user) {
    redirect('/login')
  }

  const { data: notes=[] } = await supabase
  .from('notes')
  .select('*')
  .order('created_at', { ascending: false })


  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '12px',
        padding: '40px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
      }}>

       // { Header }
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              marginBottom: '10px',
              color: '#333'
            }}>
              Welcome 👋
            </h1>
            <p style={{ color: '#666' }}>{user.email}</p>
          </div>

          <form action={logout}>
            <button
              type="submit"
              style={{
                padding: '12px 24px',
                background: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </form>
        </div>

       // {/*Success Message }
        <p style={{
          fontSize: '1.2rem',
          color: '#28a745',
          fontWeight: '500',
          marginBottom: '30px'
        }}>
          🎉 You are successfully logged in!
        </p>

       // {/*Add Note Section }
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          marginBottom: '20px',
          color: '#333'
        }}>
          Add a Note ✍️
        </h2>

        <form action={addNote}>
          <input
            type="text"
            name="title"
            placeholder="Enter note title"
            required
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              marginBottom: '15px',
              fontSize: '1rem'
            }}
          />

          <textarea
            name="content"
            placeholder="Write your note..."
            required
            rows={4}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              marginBottom: '20px',
              fontSize: '1rem'
            }}
          />

          <button
            type="submit"
            style={{
              padding: '12px 24px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            ➕ Add Note
          </button>
        </form>

      </div>
    </div>
  )
}
*/
// FRONTEND OF CODE

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { logout, addNote } from './actions'

export default async function Dashboard() {
  const supabase = await createClient()

  // Step 1: Get user
  const { data: { user }, error } = await supabase.auth.getUser()

  // Step 2: Redirect if not logged in
  if (error || !user) {
    redirect('/login')
  }

  // Fetch notes (default to empty array)
  const { data: notes = [] } = await supabase
    .from('notes')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px 20px'
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'white',
          borderRadius: '12px',
          padding: '40px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
        }}
      >

        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px',
            flexWrap: 'wrap',
            gap: '20px'
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '10px',
                color: '#333'
              }}
            >
              Welcome 👋
            </h1>
            <p style={{ color: '#666' }}>{user.email}</p>
          </div>

          <form action={logout}>
            <button
              type="submit"
              style={{
                padding: '12px 24px',
                background: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </form>
        </div>

        {/* Success Message */}
        <p
          style={{
            fontSize: '1.2rem',
            color: '#28a745',
            fontWeight: '500',
            marginBottom: '30px'
          }}
        >
          🎉 You are successfully logged in!
        </p>

        {/* Add Note Section */}
        <h2
          style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '20px',
            color: '#333'
          }}
        >
          Add a Note ✍️
        </h2>

        <form action={addNote}>
          <input
            type="text"
            name="title"
            placeholder="Enter note title"
            required
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              marginBottom: '15px',
              fontSize: '1rem'
            }}
          />

          <textarea
            name="content"
            placeholder="Write your note..."
            required
            rows={4}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              marginBottom: '20px',
              fontSize: '1rem'
            }}
          />

          <button
            type="submit"
            style={{
              padding: '12px 24px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            ➕ Add Note
          </button>
        </form>

        {/* Notes List */}
        <h2
          style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            marginTop: '40px',
            marginBottom: '20px',
            color: '#333'
          }}
        >
          Your Notes 📒
        </h2>

        {notes.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {notes.map(note => (
              <div
                key={note.id}
                style={{
                  padding: '16px',
                  borderRadius: '10px',
                  border: '1px solid #e0e0e0',
                  background: '#f9f9ff'
                }}
              >
                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    marginBottom: '8px'
                  }}
                >
                  {note.title}
                </h3>

                {note.content && (
                  <p style={{ color: '#555', marginBottom: '10px' }}>
                    {note.content}
                  </p>
                )}

                <small style={{ color: '#888' }}>
                  🕒 {new Date(note.created_at).toLocaleString()}
                </small>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#999', fontStyle: 'italic' }}>
            No notes yet. Add your first note ✨
          </p>
        )}

      </div>
    </div>
  )
}
