"use client";

import { ReactNode } from "react";
import { useTelegram } from "@/hooks/useTelegram";

export const TelegramProvider = ({ children }: { children: ReactNode }) => {
  const { tg, user, isTelegramWebApp, isLoading } = useTelegram();

  // Показываем загрузку
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Загрузка Telegram Web App...</p>
        </div>
      </div>
    );
  }

  // Проверка в провайдере - если не Telegram, показываем сообщение
  if (!isTelegramWebApp) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center max-w-md mx-4">
          <div className="text-6xl mb-4">📱</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Telegram Web App
          </h1>
          <p className="text-gray-600 mb-6">
            Это приложение работает только внутри Telegram. Откройте его через
            Telegram бота.
          </p>
          <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-500">
            <p>Чтобы использовать приложение:</p>
            <ol className="list-decimal list-inside mt-2 space-y-1">
              <li>Найдите бота в Telegram</li>
              <li>Нажмите кнопку "Start"</li>
              <li>Используйте меню бота</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
