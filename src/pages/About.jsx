import React from "react";
import Aboutimg from "../assets/about.jpeg";
import Plane from "../assets/plane.jpeg";

function About() {
  const features = [
    {
      icon: "🌍",
      title: "Global Universities",
      description:
        "Discover universities from different countries and explore educational opportunities around the world.",
    },
    {
      icon: "🔎",
      title: "Smart Search",
      description:
        "Find universities more easily with search tools that help you explore and narrow down your choices.",
    },
    {
      icon: "🎓",
      title: "Programme Discovery",
      description:
        "Explore academic programmes and discover courses that match your interests and future goals.",
    },
    {
      icon: "📊",
      title: "University Rankings",
      description:
        "Compare universities and explore ranking information to help you make informed decisions.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Explore your options",
      description:
        "Discover universities across different countries and explore the opportunities available to you.",
    },
    {
      number: "02",
      title: "Compare universities",
      description:
        "Compare university information, locations and rankings to understand your options.",
    },
    {
      number: "03",
      title: "Find your direction",
      description:
        "Narrow down your choices and identify universities that align with your academic goals.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-[#F3F7FF] text-[#0F172A]">
      {/* Animations */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(35px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .fade-up {
          animation: fadeUp .8s ease-out both;
        }

        .fade-in {
          animation: fadeIn 1s ease-out both;
        }

        .slide-in {
          animation: slideIn .9s ease-out both;
        }

        .floating {
          animation: float 4s ease-in-out infinite;
        }

        .delay-1 { animation-delay: .15s; }
        .delay-2 { animation-delay: .3s; }
        .delay-3 { animation-delay: .45s; }
        .delay-4 { animation-delay: .6s; }

        .feature-card {
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(37, 99, 235, .12);
        }

        .image-hover {
          transition: transform .5s ease;
        }

        .image-hover:hover {
          transform: scale(1.04);
        }

        @media (prefers-reduced-motion: reduce) {
          .fade-up, .fade-in, .slide-in, .floating {
            animation: none !important;
          }
          .feature-card, .image-hover {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative min-h-[570px] flex items-center pt-28 pb-16 lg:pt-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#EAF2FF] via-white to-[#DCEAFF]" />

        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-indigo-300/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 w-full">
          <div className="fade-up space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              <span>✦</span> About UniFinder
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Your Global
              <span className="block text-blue-600">Education Journey</span>
              Starts Here.
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
              We believe that every student deserves the opportunity to explore
              education beyond borders. UniFinder was created to make
              discovering universities around the world simpler, clearer and
              more accessible for international students.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/universities"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-300/50 transition duration-300"
              >
                Explore Universities <span>→</span>
              </a>

              <a
                href="#our-story"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition duration-300"
              >
                Our Story
              </a>
            </div>
          </div>

          <div className="relative slide-in delay-2">
            <div className="absolute -top-8 -right-5 sm:right-0 w-24 h-24 bg-blue-200/60 rounded-full blur-2xl" />

            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-900/15">
              <img
                src={Aboutimg}
                alt="University students celebrating graduation"
                className="w-full h-[320px] sm:h-[430px] object-cover image-hover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-white">
                <p className="text-sm font-medium text-blue-100">
                  Discover. Explore. Achieve.
                </p>
              </div>
            </div>

            <div className="floating absolute -bottom-7 -left-5 sm:-left-8 bg-white p-4 sm:p-5 rounded-2xl shadow-xl flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
                🎓
              </div>
              <div>
                <p className="font-bold text-gray-900">Think Beyond Borders</p>
                <p className="text-sm text-gray-500">
                  Explore global education
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section id="our-story" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="relative fade-up">
            <div className="absolute -top-5 -left-5 w-32 h-32 bg-blue-100 rounded-full" />

            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85"
              alt="Students studying together"
              className="relative w-full h-[320px] sm:h-[450px] object-cover rounded-[2rem] shadow-xl image-hover"
            />

            <div className="floating absolute -bottom-6 -right-3 sm:-right-6 bg-blue-600 text-white rounded-2xl p-5 sm:p-6 shadow-xl max-w-[230px]">
              <p className="text-3xl font-bold">One Goal.</p>
              <p className="text-blue-100 mt-1">
                Making university discovery easier.
              </p>
            </div>
          </div>

          <div className="fade-up delay-2 space-y-6">
            <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              ✦ Our Story
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Why We Built
              <span className="text-blue-600"> UniFinder?</span>
            </h2>

            <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
              Choosing a university abroad is one of the biggest decisions a
              student can make. While it brings exciting opportunities, the
              process of finding the right university can often be confusing and
              overwhelming.
            </p>

            <p className="text-gray-600 leading-relaxed">
              International students often have to search through countless
              websites, compare information from different sources and spend
              hours trying to understand which universities might be suitable
              for them.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We wanted to make that process easier. That is why we decided to
              build UniFinder — a platform designed to bring university
              information and discovery tools together in one convenient place.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Our goal is simple: help students spend less time searching and
              more time exploring the educational opportunities that could shape
              their future.
            </p>

            <a
              href="/universities"
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all duration-300"
            >
              Start exploring <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="py-20 sm:py-24 bg-[#F3F7FF]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
            <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              ✦ What Drives Us
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-5">
              Our Mission & Vision
            </h2>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Everything we do is guided by our belief that education should be
              easier to explore and opportunities should be easier to discover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="fade-up bg-white p-8 sm:p-10 rounded-[2rem] shadow-sm border border-blue-50">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl">
                🎯
              </div>

              <h3 className="text-2xl font-bold mt-7 mb-4">Our Mission</h3>

              <p className="text-gray-600 leading-relaxed">
                Our mission is to make international education more accessible
                by helping students discover universities, explore academic
                opportunities and make informed decisions about their future.
              </p>

              <p className="text-gray-600 leading-relaxed mt-4">
                We aim to simplify the university search process through an
                accessible platform where students can explore opportunities
                beyond their home countries.
              </p>
            </div>

            <div className="fade-up delay-2 bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 sm:p-10 rounded-[2rem] shadow-xl shadow-blue-900/10">
              <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center text-3xl">
                🌏
              </div>

              <h3 className="text-2xl font-bold mt-7 mb-4">Our Vision</h3>

              <p className="text-blue-100 leading-relaxed">
                We envision a world where discovering international education is
                no longer a complicated process, but an accessible opportunity
                for students everywhere.
              </p>

              <p className="text-blue-100 leading-relaxed mt-4">
                We hope to become a helpful starting point for students who
                dream of studying abroad, connecting them with educational
                opportunities across the globe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE UNIFINDER */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
            <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              ✦ Why UniFinder?
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-5">
              Everything You Need,
              <span className="block text-blue-600">In One Place.</span>
            </h2>

            <p className="text-gray-500 mt-5 leading-relaxed">
              We bring useful university discovery tools together to help make
              your search more convenient and organised.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, index) => (
              <div
                key={item.title}
                className={`feature-card fade-up delay-${index + 1} p-7 rounded-3xl bg-[#F8FAFF] border border-blue-100`}
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold mt-6 mb-3">{item.title}</h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNATIONAL STUDENTS */}
      <section className="py-20 sm:py-24 bg-[#F3F7FF]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="fade-up space-y-6">
            <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              ✦ For International Students
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Your Journey Is
              <span className="block text-blue-600">More Than a Search.</span>
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Studying abroad involves more than simply choosing a university.
              It means exploring a new education system, understanding different
              opportunities and making important decisions about your future.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We understand that every student's journey is different. Some know
              exactly what they want to study, while others are still
              discovering their interests and possibilities.
            </p>

            <p className="text-gray-600 leading-relaxed">
              UniFinder aims to give students a convenient place to begin that
              journey, explore their options and move forward with greater
              confidence.
            </p>
          </div>

          <div className="fade-up delay-2 relative">
            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85"
              alt="University students on campus"
              className="w-full h-[330px] sm:h-[450px] object-cover rounded-[2rem] shadow-xl image-hover"
            />

            <div className="absolute -bottom-6 left-5 right-5 sm:left-10 sm:right-10 bg-white/95 backdrop-blur-md p-5 sm:p-6 rounded-2xl shadow-xl">
              <p className="text-blue-600 font-bold text-sm">
                YOUR NEXT CHAPTER
              </p>
              <h3 className="text-xl sm:text-2xl font-bold mt-2">
                Discover what is possible.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT HELPS */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
            <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              ✦ Your Journey
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-5">
              A Simpler Way to Discover
            </h2>

            <p className="text-gray-500 mt-4">
              Start exploring your international education options with three
              simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item, index) => (
              <div
                key={item.number}
                className={`fade-up delay-${index + 1} relative p-8 rounded-3xl border border-blue-100 bg-[#F8FAFF]`}
              >
                <span className="text-5xl font-bold text-blue-200">
                  {item.number}
                </span>

                <h3 className="text-xl font-bold mt-6 mb-3">{item.title}</h3>

                <p className="text-gray-500 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 sm:px-10 pb-16 bg-white">
        <div
          className="relative max-w-7xl mx-auto overflow-hidden rounded-[2rem] px-7 sm:px-12 py-14 sm:py-20 text-center bg-cover bg-center"
          style={{ backgroundImage: `url(${Plane})` }}
        >
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-blue-300/20 blur-2xl" />

          <div className="relative fade-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-6">
              Your Future Has No Borders.
            </h2>

            <p className="text-blue-100 max-w-2xl mx-auto mt-5 leading-relaxed">
              Every great journey starts with a single step. Start exploring
              universities around the world and discover where your education
              could take you.
            </p>

            <a
              href="/searchyouruniversity"
              className="inline-flex items-center gap-3 mt-8 px-8 py-4 rounded-full bg-white text-blue-700 font-bold hover:bg-blue-50 hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Find Your University <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
