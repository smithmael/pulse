import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

export async function POST(req: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    const body = await req.json();
    
    // Figma Webhook payload handling
    // event_type: FILE_UPDATE, FILE_VERSION_UPDATE, etc.
    const { event_type, file_name, file_key, triggered_by } = body;

    if (!file_key) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    // Find project by file_key or name
    const { data: project } = await supabase
      .from('projects')
      .select('id')
      .ilike('name', `%${file_name}%`)
      .single();

    if (project) {
      await supabase.from('activity_logs').insert({
        project_id: project.id,
        type: 'figma',
        content: `Updated Figma file: ${file_name}`,
        details: `Event: ${event_type} by ${triggered_by?.handle || 'Unknown'}`,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Figma Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
