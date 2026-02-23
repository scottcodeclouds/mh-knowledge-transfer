import { NextRequest, NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';
import { generateMarkdown } from '@/lib/markdownExport';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const respondentName = searchParams.get('respondent') || 'Anonymous';

  try {
    const supabase = getSupabase();

    // Fetch all sections for this respondent
    const { data: responses, error } = await supabase
      .from('responses')
      .select('*')
      .eq('respondent_name', respondentName);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Build the data map: sectionKey -> field data
    const allData: Record<string, Record<string, unknown>> = {};
    for (const row of responses || []) {
      allData[row.section_key] = row.data;
    }

    const markdown = generateMarkdown(allData as Record<string, Record<string, string>>);

    // Save to export history
    await supabase.from('export_history').insert({
      respondent_name: respondentName,
      markdown_content: markdown,
    });

    // Return as downloadable markdown file
    return new NextResponse(markdown, {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Content-Disposition': `attachment; filename="Developer_Knowledge_Request_${respondentName}_${new Date().toISOString().split('T')[0]}.md"`,
      },
    });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
