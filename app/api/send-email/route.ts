import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createServerClient } from '@supabase/ssr';
import type { Database } from '@/types/database.types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { to, subject, html, text, messageId } = body;

    if (!to || !subject || (!html && !text)) {
      return NextResponse.json(
        { error: 'Alıcı (to), konu (subject) ve mesaj içeriği zorunludur.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'info@cihancetinkaya.org';

    // 1. Resend API ile E-Posta Gönderimi
    let emailResult = null;
    if (resendApiKey && !resendApiKey.includes('placeholder')) {
      const resend = new Resend(resendApiKey);

      const emailPayload = {
        from: `Prof. Dr. Cihan Çetinkaya <${fromEmail}>`,
        to: Array.isArray(to) ? to : [to],
        subject: subject,
        html: html || `<p>${text?.replace(/\n/g, '<br/>')}</p>`,
        replyTo: 'info@cihancetinkaya.org',
      };

      const { data, error } = await resend.emails.send(emailPayload);

      if (error) {
        console.error('[API/Send-Email] Resend gönderme hatası:', error);
        return NextResponse.json(
          { error: 'E-posta gönderilirken Resend hatası oluştu: ' + error.message },
          { status: 500 }
        );
      }

      emailResult = data;
    } else {
      console.log('[API/Send-Email] RESEND_API_KEY tanımlanmamış, simüle edildi:', {
        from: fromEmail,
        to,
        subject,
      });
      emailResult = { id: 'mock-email-' + Date.now(), simulated: true };
    }

    // 2. Eğer messageId varsa veritabanında mesajı 'replied' olarak işaretle
    if (messageId) {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (supabaseUrl && supabaseKey && !supabaseUrl.includes('placeholder')) {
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

        await supabase
          .from('messages')
          .update({
            status: 'replied',
            updated_at: new Date().toISOString(),
          })
          .eq('id', messageId);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'E-posta başarıyla gönderildi.',
      data: emailResult,
    });
  } catch (err: unknown) {
    console.error('[API/Send-Email] Sunucu Hatası:', err);
    return NextResponse.json(
      { error: 'Sunucu hatası: ' + (err instanceof Error ? err.message : String(err)) },
      { status: 500 }
    );
  }
}

