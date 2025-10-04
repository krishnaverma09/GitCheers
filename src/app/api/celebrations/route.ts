import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('celebrations')
      .select(`
        *,
        milestone:milestones(*)
      `)
      .order('created_at', { ascending: false })
      .limit(50)

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching celebrations:', error)
    return NextResponse.json({ error: 'Failed to fetch celebrations' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { milestone_id, message } = body

    // Get the current user
    const authHeader = request.headers.get('authorization')
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    )

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Create celebration
    const { data, error } = await supabase
      .from('celebrations')
      .insert({
        milestone_id,
        message,
        user_id: user.id
      })
      .select(`
        *,
        milestone:milestones(*)
      `)
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating celebration:', error)
    return NextResponse.json({ error: 'Failed to create celebration' }, { status: 500 })
  }
}
