'use client';

import Script from 'next/script';
import { useEffect, useId, useRef, useState } from 'react';
import { t } from '@/lib/i18n';

export type ContactFormType = 'consulting' | 'support';

declare global {
  interface Window {
    grecaptcha?: {
      render?: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback': () => void;
          'error-callback': () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

export default function ContactForm({
  locale,
  type
}: {
  locale: string;
  type: ContactFormType;
}) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const captchaId = useId().replace(/[:]/g, '-');
  const [scriptReady, setScriptReady] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const isSupport = type === 'support';
  const title = isSupport ? t(locale, 'contact.supportTitle') : t(locale, 'contact.consultingTitle');
  const hint = isSupport ? t(locale, 'contact.supportHint') : t(locale, 'contact.consultingHint');
  const submitLabel = isSupport
    ? t(locale, 'contact.supportSubmit')
    : t(locale, 'contact.consultingSubmit');
  const points = isSupport
    ? [
        t(locale, 'contact.supportPoint1'),
        t(locale, 'contact.supportPoint2'),
        t(locale, 'contact.supportPoint3')
      ]
    : [
        t(locale, 'contact.consultingPoint1'),
        t(locale, 'contact.consultingPoint2'),
        t(locale, 'contact.consultingPoint3')
      ];

  useEffect(() => {
    if (!siteKey || !scriptReady || !captchaContainerRef.current) {
      return;
    }

    if (widgetIdRef.current !== null) {
      return;
    }

    const resolvedSiteKey = siteKey;

    let timeoutId: number | null = null;

    function mountRecaptcha() {
      if (!captchaContainerRef.current || widgetIdRef.current !== null) {
        return;
      }

      const grecaptcha = window.grecaptcha;
      if (!grecaptcha || typeof grecaptcha.render !== 'function') {
        timeoutId = window.setTimeout(mountRecaptcha, 200);
        return;
      }

      widgetIdRef.current = grecaptcha.render(captchaContainerRef.current, {
        sitekey: resolvedSiteKey,
        callback: (token: string) => {
          setCaptchaToken(token);
          setCaptchaError('');
          setStatusMessage(t(locale, 'contact.recaptchaVerified'));
        },
        'expired-callback': () => {
          setCaptchaToken('');
          setStatusMessage('');
        },
        'error-callback': () => {
          setCaptchaToken('');
          setStatusMessage('');
          setCaptchaError(t(locale, 'contact.recaptchaError'));
        }
      });
    }

    mountRecaptcha();

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [locale, scriptReady, siteKey]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!captchaToken) {
      setCaptchaError(t(locale, 'contact.recaptchaError'));
      return;
    }

    setIsSubmitting(true);
    setCaptchaError('');

    try {
      const response = await fetch('/api/recaptcha/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ token: captchaToken })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatusMessage('');
        setCaptchaError(t(locale, 'contact.recaptchaError'));
        if (window.grecaptcha && widgetIdRef.current !== null) {
          window.grecaptcha.reset(widgetIdRef.current);
        }
        setCaptchaToken('');
        return;
      }

      setStatusMessage(t(locale, 'contact.recaptchaVerified'));
    } catch {
      setStatusMessage('');
      setCaptchaError(t(locale, 'contact.recaptchaError'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {siteKey ? (
        <Script
          id={`google-recaptcha-${captchaId}`}
          src="https://www.google.com/recaptcha/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setScriptReady(true)}
        />
      ) : null}
      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{hint}</p>
            <div className="mt-6 grid gap-4">
              <input
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                placeholder={t(locale, 'contact.name')}
              />
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                  placeholder={t(locale, 'contact.email')}
                />
                <input
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                  placeholder={t(locale, 'contact.phone')}
                />
              </div>
              <input
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                placeholder={t(locale, 'contact.company')}
              />
              {isSupport ? (
                <>
                  <input
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                    placeholder={t(locale, 'contact.product')}
                  />
                  <div className="grid gap-4 md:grid-cols-2">
                    <input
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                      placeholder={t(locale, 'contact.issueType')}
                    />
                    <input
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                      placeholder={t(locale, 'contact.supportLevel')}
                    />
                  </div>
                </>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                    placeholder={t(locale, 'contact.position')}
                  />
                  <input
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                    placeholder={t(locale, 'contact.industry')}
                  />
                </div>
              )}
              <textarea
                className="min-h-[140px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                placeholder={t(locale, 'contact.message')}
              />
            </div>
          </div>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-sky-50/70 p-6 dark:border-slate-800/70 dark:bg-slate-950">
            <div>
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t(locale, 'contact.commitmentTitle')}
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-500 dark:text-slate-400">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900">
                <div className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                  {t(locale, 'contact.robotCheck')}
                </div>
                {siteKey ? (
                  <div ref={captchaContainerRef} />
                ) : (
                  <div className="text-sm text-amber-600 dark:text-amber-300">
                    {t(locale, 'contact.recaptchaMissing')}
                  </div>
                )}
                {siteKey && !scriptReady ? (
                  <div className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                    {t(locale, 'contact.recaptchaLoading')}
                  </div>
                ) : null}
                {captchaError ? (
                  <div className="mt-3 text-sm font-medium text-rose-600 dark:text-rose-300">
                    {captchaError}
                  </div>
                ) : null}
                {statusMessage && !captchaError ? (
                  <div className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-300">
                    {statusMessage}
                  </div>
                ) : null}
              </div>
              <button
                className="w-full rounded-full bg-gradient-to-r from-sky-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-soft disabled:cursor-not-allowed disabled:opacity-50"
                type="submit"
                disabled={!captchaToken || isSubmitting || !siteKey}
              >
                {submitLabel}
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
