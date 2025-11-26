"use client";

import { useLanguage } from "@/hooks/use-language";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t bg-secondary/30">
      <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} {t('appName')}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
