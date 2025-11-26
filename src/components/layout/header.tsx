"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Menu, Bot, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { VoiceSearch } from "@/components/common/voice-search";
import { useLanguage } from "@/hooks/use-language";
import { useCart } from "@/hooks/use-cart";
import React, { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";

export function Header() {
  const { t } = useLanguage();
  const { cartCount } = useCart();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isMobile = useIsMobile();

  const navLinks = [
    { href: "/", label: t('navHome') },
    { href: "/products", label: t('navProducts') },
  ];

  const closeSheet = () => setIsSheetOpen(false);

  const desktopNav = (
    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
      {navLinks.map(link => (
        <Link
          key={link.href}
          href={link.href}
          className="text-foreground/60 transition-colors hover:text-foreground"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );

  const mobileNav = (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <div className="flex flex-col h-full">
            <div className="flex justify-between items-center border-b pb-4">
                <Link href="/" className="flex items-center gap-2" onClick={closeSheet}>
                    <Bot className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">{t('appName')}</span>
                </Link>
                <Button variant="ghost" size="icon" onClick={closeSheet}>
                    <X className="h-6 w-6"/>
                </Button>
            </div>
            <nav className="flex flex-col gap-4 text-lg font-medium mt-8">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground/80 transition-colors hover:text-foreground"
                  onClick={closeSheet}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center gap-4 px-4 md:px-6">
        {isMobile ? mobileNav : null}
        
        <Link href="/" className="hidden md:flex items-center gap-2 mr-6">
          <Bot className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">{t('appName')}</span>
        </Link>

        {isMobile && (
             <Link href="/" className="flex items-center gap-2">
                <Bot className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">{t('appName')}</span>
            </Link>
        )}

        {!isMobile && desktopNav}
        
        <div className="flex flex-1 items-center justify-end gap-4">
          <div className="hidden md:flex flex-1 max-w-sm items-center relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t('searchPlaceholder')}
              className="pl-10"
            />
            <VoiceSearch />
          </div>

          <LanguageSwitcher />

          <Link href="/cart" aria-label="Open shopping cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge
                  variant="default"
                  className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>
          
          <Link href="/login" aria-label="User login">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
