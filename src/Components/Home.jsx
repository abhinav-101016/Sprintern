import HeroBg from "../assets/mainlogo.png";
import CertificateImg from "../assets/certificate.png";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  BadgeCheck,
  CheckCircle,
  Wrench,
  Clock,
  Cpu,
  Cog,
  Building2,
} from "lucide-react";

/* ================= OUR COURSES ================= */
const courses = [
  {
    title: "Computer Science Engineering",
    desc: "Learn core CS foundations including programming, data structures, system design, and real-world software development practices.",
    icon: <Cpu size={24} className="text-blue-600" />,
    bg: "bg-blue-100",
  },
  {
    title: "Mechanical Engineering",
    desc: "Hands-on learning in manufacturing processes, CAD tools, thermodynamics, and mechanical system design with industry context.",
    icon: <Cog size={24} className="text-orange-600" />,
    bg: "bg-orange-100",
  },
  {
    title: "Civil Engineering",
    desc: "Understand structural design, construction planning, materials engineering, and real infrastructure-focused problem solving.",
    icon: <Building2 size={24} className="text-green-600" />,
    bg: "bg-green-100",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  const wheelLock = useRef(false);
  const wheelAcc = useRef(0);
  const carouselRef = useRef(null);

  const next = () => setActive((p) => (p + 1) % courses.length);
  const prev = () => setActive((p) => (p - 1 + courses.length) % courses.length);

  /* ================= SCROLL FIX ================= */
  useEffect(() => {
    const el = carouselRef.current;

    const onWheel = (e) => {
      e.preventDefault();
      if (wheelLock.current) return;

      wheelAcc.current += e.deltaY;

      if (wheelAcc.current > 80) {
        wheelLock.current = true;
        next();
      } else if (wheelAcc.current < -80) {
        wheelLock.current = true;
        prev();
      }

      if (wheelLock.current) {
        wheelAcc.current = 0;
        setTimeout(() => {
          wheelLock.current = false;
        }, 450);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section className="w-full bg-white">
      {/* ================= HERO ================= */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="text-blue-600">14-Day Courses</span>{" "}
            <span className="text-gray-900">that turn skills into proof.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-md">
            Short-term, project-driven courses focused on core engineering disciplines — with certification.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
              Get Started
            </button>
            <button className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition">
              Explore Courses
            </button>
          </div>
        </div>

        <div className="relative w-full h-[420px]">
          <img
            src={HeroBg}
            alt="Hero Visual"
            className="absolute top-0 right-0 h-full w-[70%] object-cover rounded-l-3xl"
          />
        </div>
      </div>

      {/* ================= TOP 3 FEATURE CARDS (RESTORED) ================= */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="h-full bg-white border border-gray-200 rounded-3xl px-10 py-6 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <GraduationCap className="text-blue-600" size={24} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900">
                  Industry-Graded Courses
                </h4>
              </div>

              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                Learn with curriculum built around real engineering standards and workflows used by modern tech teams.
              </p>

              <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                Focus on tools, practices, and problem-solving approaches that companies actually expect from engineers.
              </p>
            </div>

            <div className="mt-auto">
              <div className="h-px bg-gray-100 my-4" />
              <div className="flex gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-blue-600" />
                  Industry-aligned
                </div>
                <div className="flex items-center gap-2">
                  <Wrench size={16} className="text-blue-600" />
                  Modern tools
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="h-full bg-white border border-gray-200 rounded-3xl px-10 py-6 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Briefcase className="text-purple-600" size={24} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900">
                  Real-World Projects
                </h4>
              </div>

              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                Work on practical, time-bound projects inspired by real industry problem statements.
              </p>

              <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                Build, iterate, debug, and ship solutions the same way engineers do in professional environments.
              </p>
            </div>

            <div className="mt-auto">
              <div className="h-px bg-gray-100 my-4" />
              <div className="flex gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-purple-600" />
                  Time-bound
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-purple-600" />
                  Hands-on
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="h-full bg-white border border-gray-200 rounded-3xl px-10 py-6 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                <BadgeCheck className="text-white" size={24} />
              </div>
              <h4 className="text-lg font-semibold text-gray-900">
                Verified Certification
              </h4>
            </div>

            <img
              src={CertificateImg}
              alt="Certificate Preview"
              className="mt-auto w-full rounded-xl shadow-sm object-cover"
            />
          </div>
        </div>
      </div>

      {/* ================= OUR COURSES CAROUSEL ================= */}
      <div className="max-w-7xl mx-auto px-6 pb-28">
        <h2 className="text-4xl font-bold text-center mb-14">
          Our <span className="text-blue-600">Courses</span>
        </h2>

        <div
          ref={carouselRef}
          className="relative h-[320px] flex items-center justify-center overflow-hidden"
        >
          {courses.map((course, index) => {
            const left = (active - 1 + courses.length) % courses.length;
            const right = (active + 1) % courses.length;

            let x = 0,
              scale = 0.9,
              opacity = 0.5,
              zIndex = 0;

            if (index === active) {
              scale = 1;
              opacity = 1;
              zIndex = 10;
            } else if (index === left) {
              x = -360;
            } else if (index === right) {
              x = 360;
            } else {
              opacity = 0;
            }

            return (
              <motion.div
                key={index}
                animate={{ x, scale, opacity }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                style={{ zIndex }}
                className="absolute w-[340px] h-72 bg-white rounded-2xl border shadow-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${course.bg}`}>
                      {course.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {course.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm mt-4 leading-relaxed">
                    {course.desc}
                  </p>
                </div>

                <button className="mt-4 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700 transition">
                  View Course
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
