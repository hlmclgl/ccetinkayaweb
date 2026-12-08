import { NextResponse } from 'next/server';
import { getFeaturedPublications } from '@/lib/supabase/server';
import { createClient } from '@/lib/supabase/client';

export const revalidate = 60; // 60s cache

export async function GET() {
  try {
    const supabase = createClient() as any;
    const { data, error } = await supabase
      .from('publications')
      .select('*')
      .order('year', { ascending: false });

    if (error || !data || data.length === 0) {
      const fallback = await getFeaturedPublications(100);
      return NextResponse.json(fallback);
    }
    return NextResponse.json(data);
  } catch (err: unknown) {
    const fallback = await getFeaturedPublications(100);
    return NextResponse.json(fallback);
  }
}
