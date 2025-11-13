"use client";

import { useTelegram } from "@/hooks/useTelegram";

export default function Home() {
  const { tg, user } = useTelegram();

  const showMainButton = () => {
    if (tg) {
      tg.MainButton.setText("Продолжить");
      tg.MainButton.setParams({
        color: "#007AFF",
        text_color: "#FFFFFF",
      });
      tg.MainButton.show();
      tg.HapticFeedback.impactOccurred("soft");
    }
  };

  const hideMainButton = () => {
    if (tg) {
      tg.MainButton.hide();
      tg.HapticFeedback.impactOccurred("light");
    }
  };

  const sendData = () => {
    if (tg) {
      tg.sendData(
        JSON.stringify({
          action: "user_action",
          user_id: user?.id,
          timestamp: Date.now(),
        })
      );
      tg.showPopup({
        title: "Успешно!",
        message: "Данные отправлены в бот",
        buttons: [{ type: "ok" }],
      });
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500">
      {/* Header */}
      <div className="pt-6 px-4">
        <h1 className="text-2xl font-bold text-white text-center mb-2">
          Telegram Web App
        </h1>
        <p className="text-blue-100 text-center text-sm">
          Добро пожаловать в Next.js приложение
        </p>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* User Info Card */}
        {user ? (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-4 mb-4">
              {user.photo_url && (
                <img
                  src={user.photo_url}
                  alt="Avatar"
                  className="w-16 h-16 rounded-full border-2 border-blue-200"
                />
              )}
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800">
                  {user.first_name} {user.last_name || ""}
                </h2>
                {user.username && (
                  <p className="text-gray-600">@{user.username}</p>
                )}
              </div>
            </div>

            {/* Detailed User Info */}
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-500">ID пользователя:</span>
                <span className="font-mono text-gray-800">{user.id}</span>
              </div>

              {user.language_code && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Язык:</span>
                  <span className="text-gray-800 uppercase">
                    {user.language_code}
                  </span>
                </div>
              )}

              {user.is_premium && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Статус:</span>
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Telegram Premium
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center py-2">
                <span className="text-gray-500">Имя:</span>
                <span className="text-gray-800 font-medium">
                  {user.first_name}
                </span>
              </div>

              {user.last_name && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Фамилия:</span>
                  <span className="text-gray-800 font-medium">
                    {user.last_name}
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">👤</div>
            <p className="text-gray-600 font-medium">
              Информация о пользователе недоступна
            </p>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={showMainButton}
            className="bg-white rounded-xl p-4 shadow-lg active:scale-95 transition-transform flex flex-col items-center"
          >
            <div className="text-2xl mb-2">👆</div>
            <p className="text-xs font-medium text-gray-700 text-center">
              Показать кнопку
            </p>
          </button>

          <button
            onClick={hideMainButton}
            className="bg-white rounded-xl p-4 shadow-lg active:scale-95 transition-transform flex flex-col items-center"
          >
            <div className="text-2xl mb-2">👇</div>
            <p className="text-xs font-medium text-gray-700 text-center">
              Скрыть кнопку
            </p>
          </button>

          <button
            onClick={sendData}
            className="bg-white rounded-xl p-4 shadow-lg active:scale-95 transition-transform flex flex-col items-center"
          >
            <div className="text-2xl mb-2">📤</div>
            <p className="text-xs font-medium text-gray-700 text-center">
              Отправить данные
            </p>
          </button>

          <button
            onClick={() => tg?.HapticFeedback.impactOccurred("medium")}
            className="bg-white rounded-xl p-4 shadow-lg active:scale-95 transition-transform flex flex-col items-center"
          >
            <div className="text-2xl mb-2">📳</div>
            <p className="text-xs font-medium text-gray-700 text-center">
              Вибрация
            </p>
          </button>
        </div>

        {/* App Information */}
        {tg && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Информация о приложении
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Версия Web App</p>
                <p className="font-medium text-gray-800">{tg.version}</p>
              </div>
              <div>
                <p className="text-gray-500">Платформа</p>
                <p className="font-medium text-gray-800 capitalize">
                  {tg.platform}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Цветовая схема</p>
                <p className="font-medium text-gray-800 capitalize">
                  {tg.colorScheme}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Высота экрана</p>
                <p className="font-medium text-gray-800">
                  {tg.viewportHeight}px
                </p>
              </div>
            </div>
          </div>
        )}

        {/* User Data JSON (для разработки) */}
        {user && (
          <div className="bg-gray-800 rounded-2xl p-4 shadow-lg">
            <h3 className="text-white font-medium mb-2">Raw User Data:</h3>
            <pre className="text-xs text-green-400 overflow-auto">
              {JSON.stringify(user, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
