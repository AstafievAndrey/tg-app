declare global {
  interface Window {
    Telegram: {
      WebApp: {
        // Основные методы
        ready: () => void;
        expand: () => void;
        close: () => void;
        
        // Данные
        initData: string;
        initDataUnsafe: {
          user?: {
            id: number;
            first_name: string;
            last_name?: string;
            username?: string;
            language_code?: string;
            is_premium?: boolean;
            photo_url?: string;
          };
          query_id?: string;
        };
        
        // Параметры
        version: string;
        platform: string;
        colorScheme: 'light' | 'dark';
        themeParams: Record<string, string>;
        viewportHeight: number;
        viewportStableHeight: number;
        
      };
    };
  }
}

export {};