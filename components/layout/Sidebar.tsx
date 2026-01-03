"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className = "" }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const menuItems = [
    {
      title: "Quản lý Tin tức",
      icon: "article",
      path: "/admin/news",
    },
    {
      title: "Quản lý Văn bản",
      icon: "description",
      path: "/admin/docs",
    },
    {
      title: "Quản lý Slide",
      icon: "collections",
      path: "/admin/slides",
    },
  ];

  return (
    <aside
      className={`bg-surface-light dark:bg-surface-dark border-r border-gray-200 dark:border-gray-700 ${className}`}
    >
      <div className="p-6">
        <h2 className="text-xl font-bold text-primary dark:text-green-400 mb-6">
          Quản trị
        </h2>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? "bg-primary text-white"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <span className="material-icons text-xl">{item.icon}</span>
              <span className="font-medium">{item.title}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* User Section */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
            <span className="material-icons">person</span>
          </div>
          <div>
            <p className="font-medium text-gray-800 dark:text-white">Admin</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              admin@binhphu.gov.vn
            </p>
          </div>
        </div>
        <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">
          <span className="material-icons text-sm">logout</span>
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}
