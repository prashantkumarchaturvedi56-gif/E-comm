

"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Menu, Orbit, X, LogOut, Package, CircleUser, Tv2, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { VoiceSearch } from "@/components/common/voice-search";
import { useLanguage } from "@/hooks/use-language";
import { useCart } from "@/hooks/use-cart";
import React, { useState, useEffect, useMemo } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { Popover, PopoverContent, PopoverAnchor } from "@/components/ui/popover";
import { products } from "@/lib/products";
import type { Product } from "@/lib/types";
import Image from "next/image";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

export function Header() {
  const { t } = useLanguage();
  const { cartCount } = useCart();
  const { user, signOut } = useAuth();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isMobile = useIsMobile();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  
  const categories = useMemo(() => {
    const categoryMap: { [key: string]: number } = {};
    products.forEach(product => {
      if (categoryMap[product.category]) {
        categoryMap[product.category]++;
      } else {
        categoryMap[product.category] = 1;
      }
    });
    return Object.keys(categoryMap).map(category => ({
      name: category,
      count: categoryMap[category],
      href: `/products?category=${encodeURIComponent(category)}`
    }));
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const lowerCaseQuery = searchQuery.toLowerCase();
      const results = products.filter(
        (product) =>
          product.name.toLowerCase().includes(lowerCaseQuery) ||
          product.description.toLowerCase().includes(lowerCaseQuery) ||
          product.category.toLowerCase().includes(lowerCaseQuery)
      );
      setFilteredProducts(results);
      setIsPopoverOpen(results.length > 0);
    } else {
      setFilteredProducts([]);
      setIsPopoverOpen(false);
    }
  }, [searchQuery]);

  const navLinks = [
    { href: "/", label: t('navHome') },
    { href: "/products", label: t('navProducts') },
    { href: "/about", label: t('navAbout') },
    { href: "/contact", label: t('navContact') },
  ];

  const closeSheet = () => setIsSheetOpen(false);
  const closePopover = () => {
    setIsPopoverOpen(false);
    setSearchQuery("");
  };


  const searchBar = (
    <div className="relative flex-1 max-w-sm">
      <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
        <PopoverAnchor asChild>
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t('searchPlaceholder')}
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.length > 1 && setIsPopoverOpen(true)}
            />
            <VoiceSearch />
          </div>
        </PopoverAnchor>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
          <div className="p-2 text-sm text-muted-foreground">
            Found {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}.
          </div>
          <ul className="divide-y">
            {filteredProducts.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.id}`}
                  className="flex items-center gap-4 p-2 hover:bg-accent transition-colors"
                  onClick={closePopover}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={40}
                    height={40}
                    className="rounded-md object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-muted-foreground">₹{product.price.toLocaleString('en-IN')}</p>
                  </div>
                </Link>
              </li>
            ))}
             {filteredProducts.length === 0 && searchQuery.length > 1 && (
                <li className="p-4 text-center text-sm text-muted-foreground">
                  No products found.
                </li>
             )}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );

  const desktopNav = (
    <NavigationMenu>
      <NavigationMenuList>
        {navLinks.slice(0,1).map(link => (
            <NavigationMenuItem key={link.href}>
                <Link href={link.href} passHref legacyBehavior>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                        {link.label}
                    </NavigationMenuLink>
                </Link>
            </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('navProducts')}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <a
                    className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                    href="/products"
                  >
                    <Tv2 className="h-6 w-6" />
                    <div className="mb-2 mt-4 text-lg font-medium">
                      All Products
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                      Browse our extensive collection of cutting-edge electronics.
                    </p>
                  </a>
                </NavigationMenuLink>
              </li>
              {categories.map((category) => (
                 <ListItem
                    key={category.name}
                    href={category.href}
                    title={category.name}
                  >
                    {category.count} items
                 </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {navLinks.slice(2).map(link => (
          <NavigationMenuItem key={link.href}>
            <Link href={link.href} passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                {link.label}
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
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
                    <Orbit className="h-6 w-6 text-primary" />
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
  
  const userMenu = (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">User Menu</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {user ? (
            <>
              <DropdownMenuItem asChild>
                  <Link href="/account/profile">
                    <CircleUser className="mr-2 h-4 w-4" />
                    <span>My Profile</span>
                  </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                  <Link href="/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                  <Link href="/account/orders">
                      <Package className="mr-2 h-4 w-4" />
                      <span>My Orders</span>
                  </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => signOut()}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
              </DropdownMenuItem>
            </>
          ) : (
            <DropdownMenuItem asChild>
                <Link href="/login">
                  <CircleUser className="mr-2 h-4 w-4" />
                  <span>Login</span>
                </Link>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center gap-4">
          {isMobile ? mobileNav : null}
          
          <Link href="/" className="flex items-center gap-2 mr-6">
            <Orbit className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">{t('appName')}</span>
          </Link>

          {!isMobile && desktopNav}
          
          <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
            <div className="hidden md:flex flex-1 justify-end">
              {searchBar}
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
            
            {userMenu}
          </div>
        </div>
        {isMobile && (
          <div className="pb-4">
            {searchBar}
          </div>
        )}
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
