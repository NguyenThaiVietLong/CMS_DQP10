import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 border-t border-gray-800">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        {/* About Section */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white">
              <span className="material-icons text-sm">shield</span>
            </div>
            <h4 className="text-white font-bold uppercase">
              BCH Quân Sự P. Bình Phú
            </h4>
          </div>
          <p className="mb-4">
            Cơ quan thường trực quốc phòng địa phương. Chịu trách nhiệm tham
            mưu cho Đảng ủy, UBND phường về công tác quốc phòng, quân sự địa
            phương.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="text-gray-400 hover:text-white">
              <i className="material-icons">facebook</i>
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white">
              <i className="material-icons">email</i>
            </Link>
          </div>
        </div>

        {/* Menu Section */}
        <div>
          <h4 className="text-white font-bold uppercase mb-4">Danh mục</h4>
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="hover:text-secondary transition-colors"
              >
                Trang chủ
              </Link>
            </li>
            <li>
              <Link
                href="/introduction"
                className="hover:text-secondary transition-colors"
              >
                Giới thiệu tổ chức
              </Link>
            </li>
            <li>
              <Link
                href="/news"
                className="hover:text-secondary transition-colors"
              >
                Tin tức hoạt động
              </Link>
            </li>
            <li>
              <Link
                href="/docs"
                className="hover:text-secondary transition-colors"
              >
                Văn bản chỉ đạo
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-secondary transition-colors"
              >
                Hỏi đáp pháp luật
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h4 className="text-white font-bold uppercase mb-4">Liên hệ</h4>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="material-icons text-sm mr-2 mt-1">
                location_on
              </span>
              <span>
                Số 123 Đường Bình Phú, Phường 11, Quận 6, TP. Hồ Chí Minh
              </span>
            </li>
            <li className="flex items-center">
              <span className="material-icons text-sm mr-2">phone</span>
              <span>(028) 3xxx xxxx</span>
            </li>
            <li className="flex items-center">
              <span className="material-icons text-sm mr-2">email</span>
              <span>qsbinhphu@example.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-xs">
        <p>
          © 2024 Ban Chỉ Huy Quân Sự Phường Bình Phú. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
