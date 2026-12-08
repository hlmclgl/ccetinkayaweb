import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import type { Database } from '@/types/database.types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, institution, topic, message } = body;

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: 'Ad Soyad, E-posta ve Mesaj alanları zorunludur.' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    // Supabase yapılandırılmamışsa geliştirme ortamında simüle et
    if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('placeholder')) {
      console.log('[API/Contact] Supabase URL tanımlanmamış, simüle ediliyor:', {
        fullName,
        email,
        phone,
        institution,
        topic,
        message,
      });
      return NextResponse.json({
        success: true,
        message: 'Mesajınız başarıyla alındı (Geliştirme Modu).',
      });
    }

    const supabase: any = createServerClient(
      supabaseUrl,
      supabaseKey,
      {
        cookies: {
          get: () => undefined,
          set: () => {},
          remove: () => {},
        },
      }
    );

    const { error } = await supabase.from('messages').insert({
      name: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : null,
      organization: institution ? institution.trim() : null,
      topic: topic || 'danismanlik',
      message: message.trim(),
      status: 'unread',
    });

    if (error) {
      console.error('[API/Contact] Supabase insert hatası:', error);
      return NextResponse.json(
        { error: 'Mesaj kaydedilirken veritabanı hatası oluştu: ' + error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Mesajınız başarıyla iletildi.',
    });
  } catch (err: unknown) {
    console.error('[API/Contact] Genel Hata:', err);
    return NextResponse.json(
      { error: 'Sunucu hatası: ' + (err instanceof Error ? err.message : String(err)) },
      { status: 500 }
    );
  }
}
