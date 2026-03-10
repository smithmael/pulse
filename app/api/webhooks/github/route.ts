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
    
    // GitHub Webhook payload handling
    // This is a simplified version. In production, you'd verify the signature.
    const { repository, commits, pusher } = body;
    
    if (!repository || !commits) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    // Find project by repository name or a custom mapping
    // For demo, we'll just use a hardcoded project ID or look for one matching the repo name
    const { data: project } = await supabase
      .from('projects')
      .select('id')
      .ilike('name', `%${repository.name}%`)
      .single();

    if (project) {
      for (const commit of commits) {
        await supabase.from('activity_logs').insert({
          project_id: project.id,
          type: 'commit',
          content: commit.message,
          details: `Commit by ${commit.author.name} (${commit.id.substring(0, 7)})`,
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('GitHub Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
