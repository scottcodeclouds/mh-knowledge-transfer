import { NextRequest, NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// GET: Load response data for a respondent (optionally filtered by section)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const respondentName = searchParams.get('respondent') || 'Anonymous';
  const sectionKey = searchParams.get('section');

  try {
    const supabase = getSupabase();
    let query = supabase
      .from('responses')
      .select('*')
      .eq('respondent_name', respondentName);

    if (sectionKey) {
      query = query.eq('section_key', sectionKey);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}

// POST: Upsert response data for a section
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { respondentName, sectionKey, data, isComplete } = body;

  if (!respondentName || !sectionKey) {
    return NextResponse.json(
      { error: 'respondentName and sectionKey are required' },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabase();
    const { data: result, error } = await supabase
      .from('responses')
      .upsert(
        {
          respondent_name: respondentName,
          section_key: sectionKey,
          data: data || {},
          is_complete: isComplete || false,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: 'respondent_name,section_key',
        }
      )
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data: result });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
