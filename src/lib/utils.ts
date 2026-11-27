import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getVerifyUrl(
  resultId: string | number,
  host?: string | null,
  protocol?: string | null
): string {
  // If request host has gurukulvidyapeeth.org, prioritize it (e.g. result.gurukulvidyapeeth.org)
  if (host && host.includes('gurukulvidyapeeth.org')) {
    const proto = protocol || 'https';
    return `${proto}://${host}/verify/${resultId}`;
  }

  // Explicit env var if set and not pointing to vercel.app
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_BASE_URL;
  if (appUrl && !appUrl.includes('vercel.app')) {
    return `${appUrl.replace(/\/$/, '')}/verify/${resultId}`;
  }

  // If accessed locally in development
  if (host && host.startsWith('localhost')) {
    const proto = protocol || 'http';
    return `${proto}://${host}/verify/${resultId}`;
  }

  // Default canonical production URL (never vercel.app)
  return `https://result.gurukulvidyapeeth.org/verify/${resultId}`;
}

