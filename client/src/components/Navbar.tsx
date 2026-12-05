"use client";

import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Moon,
  Sun,
<<<<<<< HEAD
  Heart,
=======
  LogOut,
  LogIn,
  Package,
>>>>>>> dev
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
import { useWishlistStore } from "@/store/wishliststore";

const playwrite = Playwrite_NO({
  style: ["normal"],
  weight: ["400"],
});

export default function Navbar() {
  useAuthInit();

  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const { items, Getitem } = useCartStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
<<<<<<< HEAD
  const { items: wishlistItems, fetchWishlist } = useWishlistStore();
=======
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
>>>>>>> dev

  useEffect(() => {
    if (user?._id) {
      Getitem(); // cart
      fetchWishlist(); // wishlist
    }
  }, [user, Getitem, fetchWishlist]);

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
    { name: "Categories", href: "#" },
    // { name: "Deals", href: "#" },
    { name: "About", href: "/aboutpage" },
    { name: "Contact", href: "#" },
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
          ${
            isScrolled
              ? "w-[92%] sm:w-5/6 md:w-3/4 max-w-xl border-amber-300 rounded-lg scale-95 md:scale-90 py-1"
              : "w-full max-w-full border-transparent rounded-none scale-100 py-0"
          }
        `}
    >
      <div
        className={`container mx-auto transition-all duration-700 ease-in-out ${
          isScrolled ? "px-3 sm:px-4" : "px-4 sm:px-6"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-2 transition-all duration-700 ease-in-out ${
            isScrolled ? "h-12" : "h-14 sm:h-16"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div
                className={`${playwrite.className} text-lg sm:text-xl font-semibold dark:text-white text-black whitespace-nowrap`}
              >
                Shidah<span className="italic ml-1">.in</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div
            className={`
<<<<<<< HEAD
                hidden md:flex items-center
                ${
                  isScrolled
                    ? "absolute left-1/2 transform -translate-x-1/2 w-auto max-w-[280px]"
                    : "flex-1 justify-center"
                }
=======
                hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2
                transition-all duration-700 ease-in-out
>>>>>>> dev
                ${isScrolled ? "scale-90" : "scale-100"}
              `}
          >
            <div className={`flex items-center ${isScrolled ? "space-x-4" : "space-x-6"}`}>
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
<<<<<<< HEAD
                      font-medium text-black-500 relative group whitespace-nowrap
=======
                      font-medium text-black-500 relative group transition-all duration-700 ease-in-out
>>>>>>> dev
                      ${isScrolled ? "text-xs" : "text-sm"}
                    `}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className={`transition-all duration-700 ease-in-out ${
                isScrolled ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10"
              }`}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`${
                isScrolled ? "h-8 w-8" : "h-10 w-10"
              } hover:bg-white/10`}
            >
              {theme === "dark" ? (
                <Sun
                  className={`text-yellow-400 transition-all duration-700 ease-in-out ${
                    isScrolled ? "h-4 w-4" : "h-5 w-5"
                  }`}
                />
              ) : (
                <Moon
                  className={`text-black-600 transition-all duration-700 ease-in-out ${
                    isScrolled ? "h-4 w-4" : "h-5 w-5"
                  }`}
                />
              )}
            </Button>

            {/* Desktop Search */}
            <div
              className={`hidden sm:flex items-center justify-end overflow-hidden transition-all duration-700 ease-in-out ${
                isScrolled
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
<<<<<<< HEAD
                )}
              </div>
            )}
=======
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
>>>>>>> dev

            {/* Cart */}
            {user && (
              <Button
                variant="ghost"
                size="icon"
                className={`relative hover:bg-white/10 transition-all duration-700 ease-in-out ${
                  isScrolled ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10"
                }`}
                onClick={() => router.push("/usercart")}
              >
                <ShoppingCart
<<<<<<< HEAD
                  className={`text-black dark:text-white ${
=======
                  className={`text-black dark:text-white transition-all duration-700 ease-in-out ${
>>>>>>> dev
                    isScrolled ? "h-4 w-4" : "h-5 w-5"
                  }`}
                />
                <span
                  className={`
                      absolute rounded-full bg-red-500 text-white flex items-center justify-center transition-all duration-700 ease-in-out
                      ${
                        isScrolled
                          ? "-top-0.5 -right-0.5 h-3.5 w-3.5 text-[8px]"
                          : "top-0 right-0 sm:-top-1 sm:-right-1 h-4 w-4 text-[10px]"
                      }
                    `}
                >
                  {items.length}
                </span>
              </Button>
            )}

            {/* Wishlist */}
            {user && (
              <Button
                variant="ghost"
                size="icon"
                className={`relative hover:bg-white/10 ${
                  isScrolled ? "h-8 w-8" : "h-10 w-10"
                }`}
                onClick={() => router.push("/wishlist")}
              >
                <Heart
                  className={`text-black dark:text-white ${
                    isScrolled ? "h-4 w-4" : "h-5 w-5"
                  }`}
                />

                {wishlistItems.length > 0 && (
                  <span
                    className={`
          absolute rounded-full bg-pink-500 text-white flex items-center justify-center
          ${
            isScrolled
              ? "-top-1 -right-1 h-3 w-3 text-[8px]"
              : "-top-1 -right-1 h-4 w-4 text-[10px]"
          }
        `}
                  >
                    {wishlistItems.length}
                  </span>
                )}
              </Button>
            )}

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`hover:bg-white/10 transition-all duration-700 ease-in-out ${
                      isScrolled ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10"
                    }`}
                  >
                    <User
                      className={`text-black dark:text-white transition-all duration-700 ease-in-out ${
                        isScrolled ? "h-4 w-4" : "h-5 w-5"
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
                  className={`md:hidden hover:bg-muted transition-all duration-700 ease-in-out ${
                    isScrolled ? "h-8 w-8" : "h-9 w-9"
                  }`}
                >
                  <Menu
                    className={`transition-all duration-700 ease-in-out ${
                      isScrolled ? "h-4 w-4" : "h-5 w-5"
                    }`}
                  />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="
                  pointer-events-auto
<<<<<<< HEAD
                  w-80 p-6 h-full overflow-y-auto tracking-wide
                  bg-white/20 dark:bg-white/10 
                  backdrop-blur-xl
                  border border-white/20 dark:border-white/10
                  shadow-[0_8px_32px_rgba(0,0,0,0.2)]
                  rounded-2xl
                "
              >
=======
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
                    Shidah<span className="italic ml-1">.in</span>
                  </SheetTitle>
                </SheetHeader>

>>>>>>> dev
                {/* Navigation Items */}
                <nav className="flex flex-col space-y-1 mt-2">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
<<<<<<< HEAD
                      className="text-base font-medium text-white-400"
=======
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-base font-medium text-neutral-800 dark:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
>>>>>>> dev
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>

                {/* Divider */}
                <div className="border-t border-black/10 dark:border-white/15 my-2" />

                {/* Actions */}
<<<<<<< HEAD
                <div className="flex flex-col space-y-4">
                  <Button
                    variant="ghost"
                    className="justify-start text-black dark:text-white"
                  >
                    <Search className="mr-2 h-4 w-4" /> Search
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-black dark:text-white"
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" /> Cart (
                    {items.length})
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-black dark:text-white"
                    onClick={() => router.push("/wishlist")}
                  >
                    <Heart className="mr-2 h-4 w-4" /> Wishlist (
                    {wishlistItems.length})
                  </Button>

                  <Button
                    variant="ghost"
                    className="justify-start text-black dark:text-white"
                  >
                    <User className="mr-2 h-4 w-4" /> Profile
                  </Button>
=======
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
>>>>>>> dev
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}