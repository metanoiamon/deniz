
import { useEffect, useRef } from "react";
import "./About.css";

const galleryImages = [
  {
    src: "/images/DSC07257.JPG",
    alt: "فضای داخلی فست فود دنیز",
  },
  {
    src: "/images/DSC07294.JPG",
    alt: "غذاهای فست فود دنیز",
  },
  {
    src: "/images/about/deniz-family.jpg",
    alt: "لحظات حضور مشتریان در دنیز",
  },
  {
    src: "/images/about/deniz-coffee.jpg",
    alt: "نوشیدنی‌های دنیز",
  },
  {
    src: "/images/about/deniz-event.jpg",
    alt: "لحظات و رویدادهای دنیز",
  },
];

function About() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".about-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const moveSlider = (direction) => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const amount = slider.clientWidth * 0.8;

    slider.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <main className="about-page" dir="rtl">
      {/* تصویر اصلی */}
      <section className="about-hero">
        <div className="about-hero-image">
          <img
            src="/images/about/deniz-exterior.jpg"
            alt="نمای بیرونی فست فود دنیز"
            fetchPriority="high"
          />
        </div>

        <div className="about-hero-content">
          <span>به دنیز خوش آمدید</span>
          <h1>داستان خوشمزه دنیز</h1>
          <p>طعم خوب غذا، حس خوب کنار هم بودن</p>
        </div>
      </section>

      {/* معرفی مجموعه */}
      <section className="about-intro about-reveal">
        <div className="about-section-heading">
          <span>درباره مجموعه ما</span>
          <h2>دنیز؛ جایی برای تجربه طعم‌های دوست‌داشتنی</h2>
        </div>

        <div className="about-intro-text">
          <p>
            در فست فود دنیز تلاش می‌کنیم هر بار که مهمان ما هستید،
            تجربه‌ای خوشایند از غذا و دورهمی داشته باشید.
            دنیز با همین نگاه شکل گرفته است؛ جایی برای لذت بردن
            از طعم‌های متنوع و ساختن لحظه‌های خوب در کنار عزیزان.
          </p>

          <p>
            برای ما کیفیت فقط به ظاهر غذا محدود نمی‌شود.
            تازگی مواد اولیه، دقت در آماده‌سازی و توجه به جزئیات،
            بخش مهمی از مسیری است که برای رضایت شما دنبال می‌کنیم.
          </p>

          <p>
            از پیتزا و برگر گرفته تا سوخاری، ساندویچ و پاستا،
            در کنار صبحانه و نوشیدنی‌های متنوع، تلاش کرده‌ایم
            انتخاب‌های مختلفی برای سلیقه‌های گوناگون فراهم کنیم.
          </p>

          <p>
            فضای دنیز را برای دورهمی دوستانه و خانوادگی آماده کرده‌ایم؛
            چون باور داریم یک غذای خوب وقتی لذت‌بخش‌تر می‌شود
            که در کنار آدم‌های دوست‌داشتنی تجربه شود.
          </p>

          <p>
            همراهی و رضایت شما برای ما ارزشمند است.
            نظراتتان را می‌شنویم و برای بهتر شدن کیفیت غذا و خدمات،
            هر روز تلاش می‌کنیم.
          </p>
        </div>
      </section>

      {/* ویژگی‌ها */}
      <section className="about-values about-reveal">
        <div className="about-value">
          <span className="about-value-icon">✦</span>
          <h3>توجه به کیفیت</h3>
          <p>اهمیت دادن به تازگی مواد اولیه و کیفیت آماده‌سازی غذا</p>
        </div>

        <div className="about-value">
          <span className="about-value-icon">♡</span>
          <h3>رضایت شما</h3>
          <p>شنیدن نظرات مشتریان و تلاش برای بهتر شدن خدمات</p>
        </div>

        <div className="about-value">
          <span className="about-value-icon">☕</span>
          <h3>تنوع انتخاب</h3>
          <p>انتخاب‌های متنوع برای وعده‌ها و سلیقه‌های مختلف</p>
        </div>
      </section>

      {/* گالری تصاویر */}
      <section className="about-gallery about-reveal">
        <div className="about-gallery-heading">
          <div>
            <span>گوشه‌ای از دنیز</span>
            <h2>لحظه‌های خوشمزه و دوست‌داشتنی</h2>
          </div>

          <div className="about-gallery-controls">
            <button
              type="button"
              onClick={() => moveSlider("prev")}
              aria-label="تصویر قبلی"
            >
              →
            </button>

            <button
              type="button"
              onClick={() => moveSlider("next")}
              aria-label="تصویر بعدی"
            >
              ←
            </button>
          </div>
        </div>

        <div className="about-gallery-slider" ref={sliderRef}>
          {galleryImages.map((image, index) => (
            <div className="about-gallery-item" key={image.src}>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                draggable="false"
              />
            </div>
          ))}
        </div>

        <p className="about-gallery-note">
          برای دیدن تصاویر بیشتر، اسلایدر را به چپ و راست بکشید.
        </p>
      </section>

      {/* پایان صفحه */}
      <section className="about-end about-reveal">
        <span>میزبان لحظه‌های خوب شما</span>
        <h2>منتظر دیدارتان در دنیز هستیم 💛</h2>
      </section>
    </main>
  );
}

export default About;
