'use client';

import { useEffect, useState } from 'react';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  photo_url?: string;
}

interface UseTelegramReturn {
  tg: any;
  user: TelegramUser | null;
  isTelegramWebApp: boolean;
  isLoading: boolean;
}

export const useTelegram = (): UseTelegramReturn => {
  const [tg, setTg] = useState<any>(null);
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Проверяем, находимся ли мы в Telegram Web App
  const isTelegramWebApp = typeof window !== 'undefined' && !!window.Telegram?.WebApp;

  useEffect(() => {
    if (isTelegramWebApp) {
      const telegram = window.Telegram.WebApp;
      setTg(telegram);

      // Инициализация
      telegram.ready();
      telegram.expand();

      // Получаем данные пользователя
      const userData = telegram.initDataUnsafe?.user;
      if (userData) {
        setUser(userData);
      }

      setIsLoading(false);
    } else {
      // Не в Telegram Web App
      setIsLoading(false);
    }
  }, [isTelegramWebApp]);

  console.log(user);

  return {
    tg,
    user,
    isTelegramWebApp,
    isLoading
  };
};