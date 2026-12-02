
import { lazy, Suspense, useEffect, useState } from "react";

import Header from "./components/header/header";
import Hero from "./components/Hero/Hero";
import FoodMenu from "./components/FoodMenu/FoodMenu";
import CafeMenu from "./components/CafeMenu/CafeMenu";
import Survey from "./components/Survey/Survey";
import Footer from "./components/Footer/Footer";
import Cart from "./components/Cart/Cart";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";

import { CartProvider } from "./context/CartContext";

// پنل مدیریت با آدرس مستقیم /admin
const AdminPanel = lazy(() =>
  import("./components/Admin/Adminpanel")
);

function AppContent() {
  const [currentPage, setCurrentPage] = useState("home");
  const [showSurvey, setShowSurvey] = useState(false);

  // تشخیص مسیر فعلی
  const [currentPath, setCurrentPath] = useState(
    window.location.pathname
  );

  // هماهنگی با دکمه‌های عقب و جلو مرورگر
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      setCurrentPage("home");
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // مسیر استاندارد بدون اسلش انتهایی
  const normalizedPath =
    currentPath.replace(/\/+$/, "") || "/";

  // رفتن به مسیر موردنظر
  const navigateTo = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }

    setCurrentPath(path);
    setCurrentPage("home");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // بازگشت به صفحه اصلی
  const goHome = () => {
    navigateTo("/");
  };

  // باز کردن صفحه درباره ما
  const openAbout = () => {
    navigateTo("/about");
  };

  // باز کردن صفحه تماس با ما
  const openContact = () => {
    navigateTo("/contact");
  };

  // نمایش سبد خرید
  const openCart = () => {
    setCurrentPage("cart");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // باز کردن نظرسنجی
  const openSurvey = () => {
    if (normalizedPath !== "/") {
      navigateTo("/");
    }

    setCurrentPage("home");
    setShowSurvey(true);

    window.setTimeout(() => {
      document.getElementById("survey")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  };

  // خروج از پنل مدیریت و بازگشت به سایت
  const closeAdmin = () => {
    navigateTo("/");
  };

  // اگر آدرس /admin باشد، فقط پنل مدیریت نمایش داده شود
  if (normalizedPath === "/admin") {
    return (
      <Suspense
        fallback={
          <div className="admin-loading" dir="rtl">
            در حال بارگذاری پنل مدیریت...
          </div>
        }
      >
        <AdminPanel onClose={closeAdmin} />
      </Suspense>
    );
  }

  return (
    <>
      <Header
        onCartClick={openCart}
        onHomeClick={goHome}
        onSurveyClick={openSurvey}
        onAboutClick={openAbout}
        onContactClick={openContact}
      />

      {normalizedPath === "/contact" ? (
        <main>
          <Contact />
        </main>
      ) : normalizedPath === "/about" ? (
        <main>
          <About />
        </main>
      ) : currentPage === "cart" ? (
        <Cart onBack={goHome} />
      ) : (
        <main id="home">
          <Hero />

          <FoodMenu onOpenCart={openCart} />

          <CafeMenu onOpenCart={openCart} />

          {/* بخش نظرسنجی */}
          {showSurvey && (
            <section id="survey">
              <Survey />
            </section>
          )}
        </main>
      )}

      <Footer />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
