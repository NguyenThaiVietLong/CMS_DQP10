"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo & Title */}
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary font-bold text-xl shadow-inner">
            <span className="material-icons">shield</span>
          </div>
          <div>
            <h1 className="text-lg font-bold uppercase tracking-wider leading-none">
              BCH Quân Sự
            </h1>
            <p className="text-xs text-green-100 opacity-90 uppercase tracking-widest">
              Phường Bình Phú
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 text-sm font-medium">
          <Link
            href="/"
            className={
              isActive("/")
                ? "text-secondary border-b-2 border-secondary font-bold"
                : "hover:text-secondary transition-colors py-2 border-b-2 border-transparent hover:border-secondary"
            }
          >
            Trang Chủ
          </Link>
          <Link
            href="/introduction"
            className={
              isActive("/introduction")
                ? "text-secondary border-b-2 border-secondary font-bold"
                : "hover:text-secondary transition-colors py-2 border-b-2 border-transparent hover:border-secondary"
            }
          >
            Giới Thiệu
          </Link>
          <Link
            href="/news"
            className={
              isActive("/news")
                ? "text-secondary border-b-2 border-secondary font-bold"
                : "hover:text-secondary transition-colors py-2 border-b-2 border-transparent hover:border-secondary"
            }
          >
            Tin Tức - Sự Kiện
          </Link>
          <Link
            href="/docs"
            className={
              isActive("/docs")
                ? "text-secondary border-b-2 border-secondary font-bold"
                : "hover:text-secondary transition-colors py-2 border-b-2 border-transparent hover:border-secondary"
            }
          >
            Văn Bản Chỉ Đạo
          </Link>
          <Link
            href="/contact"
            className={
              isActive("/contact")
                ? "text-secondary border-b-2 border-secondary font-bold"
                : "hover:text-secondary transition-colors py-2 border-b-2 border-transparent hover:border-secondary"
            }
          >
            Liên Hệ
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors focus:outline-none">
            <span className="material-icons text-white text-sm">search</span>
          </button>
          <Link
            href="/admin/news"
            className="hidden sm:inline-block bg-secondary hover:bg-yellow-500 text-primary px-4 py-2 rounded font-bold text-sm transition-colors shadow-md"
          >
            Đăng Nhập
          </Link>
          <button className="md:hidden text-white focus:outline-none">
            <span className="material-icons">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
