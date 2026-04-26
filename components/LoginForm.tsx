'use client';

import Script from 'next/script';
import { useEffect, useId, useRef, useState } from 'react';
import { t } from '@/lib/i18n';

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

export default function LoginForm({ locale }: { locale: string }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const captchaId = useId().replace(/[:]/g, '-');
  const [scriptReady, setScriptReady] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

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
          setStatusMessage(t(locale, 'login.recaptchaVerified'));
        },
        'expired-callback': () => {
          setCaptchaToken('');
          setStatusMessage('');
        },
        'error-callback': () => {
          setCaptchaToken('');
          setStatusMessage('');
          setCaptchaError(t(locale, 'login.recaptchaError'));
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
      setCaptchaError(t(locale, 'login.recaptchaError'));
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
        setCaptchaError(t(locale, 'login.recaptchaError'));
        if (window.grecaptcha && widgetIdRef.current !== null) {
          window.grecaptcha.reset(widgetIdRef.current);
        }
        setCaptchaToken('');
        return;
      }

      setStatusMessage(t(locale, 'login.recaptchaVerified'));
    } catch {
      setStatusMessage('');
      setCaptchaError(t(locale, 'login.recaptchaError'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {siteKey ? (
        <Script
          id={`google-recaptcha-login-${captchaId}`}
          src="https://www.google.com/recaptcha/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setScriptReady(true)}
        />
      ) : null}

      <form className="mt-5 grid gap-3 px-8 pb-7" onSubmit={handleSubmit}>
        <input
          className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
          placeholder={t(locale, 'login.email')}
          type="email"
        />
        <input
          className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
          placeholder={t(locale, 'login.password')}
          type="password"
        />
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              className="h-4 w-4 rounded-md border border-slate-300 text-sky-600 focus:ring-2 focus:ring-sky-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-sky-500/30"
            />
            {t(locale, 'login.remember')}
          </label>
          <button
            type="button"
            className="text-sm font-medium text-sky-600 transition hover:text-sky-800 dark:text-sky-300"
          >
            {t(locale, 'login.forgot')}
          </button>
        </div>

        <div className="px-1 py-2">
          <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {t(locale, 'login.robotCheck')}
          </div>
          <div className="mt-2">
            {siteKey ? (
              <div ref={captchaContainerRef} />
            ) : (
              <div className="text-sm text-amber-600 dark:text-amber-300">
                {t(locale, 'login.recaptchaMissing')}
              </div>
            )}
          </div>
          {siteKey && !scriptReady ? (
            <div className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {t(locale, 'login.recaptchaLoading')}
            </div>
          ) : null}
          {captchaError ? (
            <div className="mt-2 text-sm font-medium text-rose-600 dark:text-rose-300">
              {captchaError}
            </div>
          ) : null}
          {statusMessage && !captchaError ? (
            <div className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-300">
              {statusMessage}
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={!captchaToken || isSubmitting || !siteKey}
          className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(37,99,235,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(37,99,235,0.45)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t(locale, 'nav.login')}
        </button>
      </form>
    </>
  );
}
