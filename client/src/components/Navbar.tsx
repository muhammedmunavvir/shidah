"use client";

import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Moon,
  Sun,
  LogOut,
  LogIn,
  Package,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuthStore } from "@/store/useAuthstore";
import { useCartStore } from "@/store/userCartstore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Playwrite_NO } from "next/font/google";
import { useAuthInit } from "@/hooks/useAuthInit";
import { logoutapi } from "@/api/logout";
import { STORE_CATEGORIES } from "@/constants/categories";

const playwrite = Playwrite_NO({
  style: ["normal"],
  weight: ["400"],
});

export default function Navbar() {
  useAuthInit();

  const { theme, resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const { items, Getitem } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (user?._id) Getitem();
  }, [user, Getitem]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY > 50) {
        setIsScrolled(true);
        setIsSearchOpen(false);
      } else if (scrollY < 20) {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigationItems = [
    { name: "Products", href: "/allproducts" },
    { name: "Categories", href: "/allproducts" },
    // { name: "Deals", href: "/allproducts?deals=true" },
    { name: "About", href: "/aboutpage" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLogin = () => router.push("/auth/googleauth");

  async function handleLogout() {
    try {
      await logoutapi();
      logout();
    } catch (error) {
      console.log("Logout error:", error);
    }
  }

  return (
    <nav
      suppressHydrationWarning
      style={{ borderWidth: "0 0.5px 0.5px 0.5px" }}
      className={`
          sticky top-0 z-50 mx-auto origin-top bg-white/75 dark:bg-black/70 backdrop-blur-lg
          border transition-all duration-700 ease-in-out
          ${isScrolled
          ? "w-[92%] sm:w-5/6 md:w-3/4 max-w-xl border-amber-300 rounded-lg scale-95 md:scale-90 py-1"
          : "w-full max-w-full border-transparent rounded-none scale-100 py-0"
        }
        `}
    >
      <div
        className={`container mx-auto transition-all duration-700 ease-in-out ${isScrolled ? "px-3 sm:px-4" : "px-4 sm:px-6"
          }`}
      >
        <div
          className={`flex items-center justify-between gap-2 transition-all duration-700 ease-in-out ${isScrolled ? "h-12" : "h-14 sm:h-16"
            }`}
        >
          {/* Logo */}
          {/* <div className="flex items-center space-x-3 flex-shrink-0">
              <Link href="/" className="flex items-center space-x-2">
                {/* image container must be relative for next/image fill 
                <div
                  className={`relative overflow-hidden rounded-md flex items-center justify-center
                    ${isScrolled ? "h-6 w-6" : "h-8 w-8"}
                  `}
                  aria-hidden={false}
                >
                  <img
                    src="https://res.cloudinary.com/dwypehszo/image/upload/v1764398757/Group_1_qnswwg.jpg"
                    alt="Shidah logo"
                    sizes={isScrolled ? "24px" : "32px"}
                    className="object-contain"
                    
                  />
                </div>

              </Link>
            </div> */}

          <div className="flex items-center space-x-2 flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div
                className={`${playwrite.className} text-lg sm:text-xl font-semibold dark:text-white text-black whitespace-nowrap`}
              >
                Shida.in
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div
            className={`
                hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2
                transition-all duration-700 ease-in-out
                ${isScrolled ? "scale-90" : "scale-100"}
              `}
          >
            <div className="flex items-center space-x-6">
              {navigationItems.map((item) =>
                item.name === "Categories" ? (
                  <DropdownMenu key={item.name}>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className={`
                          font-medium text-black-500 relative group transition-all duration-700 ease-in-out
                          inline-flex items-center gap-1 cursor-pointer focus:outline-none
                          ${isScrolled ? "text-xs" : "text-sm"}
                        `}
                      >
                        {item.name}
                        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 group-hover:w-full transition-all duration-300" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center" className="w-48">
                      <DropdownMenuItem asChild>
                        <Link href="/allproducts" className="cursor-pointer font-medium">
                          All Categories
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {STORE_CATEGORIES.map((category) => (
                        <DropdownMenuItem key={category} asChild>
                          <Link
                            href={`/allproducts?category=${encodeURIComponent(category)}`}
                            className="cursor-pointer"
                          >
                            {category}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                        font-medium text-black-500 relative group transition-all duration-700 ease-in-out
                        ${isScrolled ? "text-xs" : "text-sm"}
                      `}
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 group-hover:w-full transition-all duration-300" />
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              className={`transition-all duration-700 ease-in-out ${isScrolled ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10"
                }`}
              onClick={() =>
                setTheme((resolvedTheme ?? theme) === "dark" ? "light" : "dark")
              }
            >
              {!mounted ? (
                <span
                  className={`block transition-all duration-700 ease-in-out ${isScrolled ? "h-4 w-4" : "h-5 w-5"
                    }`}
                />
              ) : (resolvedTheme ?? theme) === "dark" ? (
                <Sun
                  className={`text-yellow-400 transition-all duration-700 ease-in-out ${isScrolled ? "h-4 w-4" : "h-5 w-5"
                    }`}
                />
              ) : (
                <Moon
                  className={`text-black-600 transition-all duration-700 ease-in-out ${isScrolled ? "h-4 w-4" : "h-5 w-5"
                    }`}
                />
              )}
            </Button>

            {/* Desktop Search */}
            <div
              className={`hidden sm:flex items-center justify-end overflow-hidden transition-all duration-700 ease-in-out ${isScrolled
                ? "w-0 opacity-0 -mr-1 sm:-mr-3 pointer-events-none"
                : "w-40 opacity-100"
                }`}
            >
              {isSearchOpen ? (
                <div className="flex items-center space-x-2 w-full">
                  <Input
                    type="text"
                    placeholder="Search..."
                    className="h-8 rounded-sm flex-1"
                    autoFocus
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 hover:bg-white/10"
                  onClick={() => setIsSearchOpen(true)}
                >
                  <Search className="h-5 w-5 text-black dark:text-white" />
                </Button>
              )}
            </div>

            {/* Cart */}
            {user && (
              <Button
                variant="ghost"
                size="icon"
                className={`relative hover:bg-white/10 transition-all duration-700 ease-in-out ${isScrolled ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10"
                  }`}
                onClick={() => router.push("/usercart")}
              >
                <ShoppingCart
                  className={`text-black dark:text-white transition-all duration-700 ease-in-out ${isScrolled ? "h-4 w-4" : "h-5 w-5"
                    }`}
                />
                <span
                  className={`
                      absolute rounded-full bg-red-500 text-white flex items-center justify-center transition-all duration-700 ease-in-out
                      ${isScrolled
                      ? "-top-0.5 -right-0.5 h-3.5 w-3.5 text-[8px]"
                      : "top-0 right-0 sm:-top-1 sm:-right-1 h-4 w-4 text-[10px]"
                    }
                    `}
                >
                  {items.length}
                </span>
              </Button>
            )}

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`hover:bg-white/10 transition-all duration-700 ease-in-out ${isScrolled ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10"
                      }`}
                  >
                    <User
                      className={`text-black dark:text-white transition-all duration-700 ease-in-out ${isScrolled ? "h-4 w-4" : "h-5 w-5"
                        }`}
                    />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem>
                    <img
                      referrerPolicy="no-referrer"
                      src={user?.avatar || "/default-avatar.png"}
                      alt="profile"
                      className="mr-2 h-7 w-7 rounded-full object-cover"
                    />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/myOrders" className="flex items-center">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                className={`
                    bg-gray-100 rounded-sm dark:text-black whitespace-nowrap transition-all duration-700 ease-in-out
                    ${isScrolled ? "h-7 px-2 text-xs" : "h-8 px-2.5 sm:px-3 text-xs sm:text-sm"}
                  `}
                onClick={handleLogin}
              >
                Sign in
              </button>
            )}

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`md:hidden hover:bg-muted transition-all duration-700 ease-in-out ${isScrolled ? "h-8 w-8" : "h-9 w-9"
                    }`}
                >
                  <Menu
                    className={`transition-all duration-700 ease-in-out ${isScrolled ? "h-4 w-4" : "h-5 w-5"
                      }`}
                  />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="
                  pointer-events-auto
                  w-[82vw] max-w-xs p-6 h-full overflow-y-auto tracking-wide
                  bg-white/90 dark:bg-neutral-950/90
                  backdrop-blur-xl
                  border-l border-black/10 dark:border-white/15
                  shadow-[0_8px_32px_rgba(0,0,0,0.25)]
                  rounded-l-2xl rounded-r-none
                "
              >
                <SheetHeader className="p-0 pb-4 border-b border-black/10 dark:border-white/15 text-left">
                  <SheetTitle
                    className={`${playwrite.className} text-xl font-semibold text-black dark:text-white`}
                  >
                    hhhhhh<span className="italic ml-1">.in</span>
                  </SheetTitle>
                </SheetHeader>

                {/* Navigation Items */}
                <nav className="flex flex-col space-y-1 mt-2">
                  {navigationItems.map((item) =>
                    item.name === "Categories" ? (
                      <div key={item.name} className="flex flex-col">
                        <button
                          type="button"
                          onClick={() =>
                            setIsMobileCategoriesOpen((prev) => !prev)
                          }
                          className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-neutral-800 dark:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                        >
                          <span>{item.name}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isMobileCategoriesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isMobileCategoriesOpen && (
                          <div className="flex flex-col pl-4 space-y-1 mt-1 mb-1">
                            <Link
                              href="/allproducts"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="px-3 py-2 rounded-lg text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                            >
                              All Categories
                            </Link>
                            {STORE_CATEGORIES.map((category) => (
                              <Link
                                key={category}
                                href={`/allproducts?category=${encodeURIComponent(category)}`}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="px-3 py-2 rounded-lg text-sm text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                              >
                                {category}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="px-3 py-2.5 rounded-lg text-base font-medium text-neutral-800 dark:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                      >
                        {item.name}
                      </Link>
                    )
                  )}
                </nav>

                {/* Divider */}
                <div className="border-t border-black/10 dark:border-white/15 my-2" />

                {/* Actions */}
                <div className="flex flex-col space-y-2">
                  {user ? (
                    <>
                      <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-black/5 dark:bg-white/5 mb-1">
                        <img
                          referrerPolicy="no-referrer"
                          src={user?.avatar || "/default-avatar.png"}
                          alt="profile"
                          className="h-8 w-8 rounded-full object-cover flex-shrink-0"
                        />
                        <span className="text-xs text-neutral-600 dark:text-neutral-300 truncate">
                          {user.email}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        className="justify-start text-neutral-800 dark:text-neutral-100"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          router.push("/usercart");
                        }}
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" /> Cart (
                        {items.length})
                      </Button>
                      <Button
                        variant="ghost"
                        className="justify-start text-neutral-800 dark:text-neutral-100"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          router.push("/myOrders");
                        }}
                      >
                        <Package className="mr-2 h-4 w-4" /> Orders
                      </Button>
                      <Button
                        variant="ghost"
                        className="justify-start text-red-600 dark:text-red-400"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          handleLogout();
                        }}
                      >
                        <LogOut className="mr-2 h-4 w-4" /> Sign out
                      </Button>
                    </>
                  ) : (
                    <Button
                      className="justify-start"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleLogin();
                      }}
                    >
                      <LogIn className="mr-2 h-4 w-4" /> Sign in
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
