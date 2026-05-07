import CanvasBackground from "../sections/CanvasBackground";
import Navigation from "../sections/Navigation";
import HeroSection from "../sections/HeroSection";
import ChatDemoSection from "../sections/ChatDemoSection";
import PaymentSection from "../sections/PaymentSection";
import AssignmentSection from "../sections/AssignmentSection";
import EcosystemSection from "../sections/EcosystemSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-brand-cream">
      <CanvasBackground />
      <Navigation />

      <main className="relative">
        <HeroSection />
        <ChatDemoSection />
        <PaymentSection />
        <AssignmentSection />
        <EcosystemSection />
      </main>

      {/* Footer */}
      <footer
        className="relative bg-gray-900 text-white py-12 px-6 md:px-12"
        style={{ zIndex: 60 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-brand-green flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" />
                  </svg>
                </div>
                <span className="font-bold text-lg">AI Academic Assistant</span>
              </div>
              <p className="text-gray-400 text-sm max-w-md">
                Empowering students and lecturers with intelligent, campus-aware
                assistance. Built for African universities, designed for
                academic success.
              </p>
            </div>

            <div className="flex flex-wrap gap-8">
              <div>
                <h4 className="font-semibold text-sm mb-3">Features</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a
                      href="#course-qa"
                      className="hover:text-white transition-colors"
                    >
                      Course Q&A
                    </a>
                  </li>
                  <li>
                    <a
                      href="#payments"
                      className="hover:text-white transition-colors"
                    >
                      Payments
                    </a>
                  </li>
                  <li>
                    <a
                      href="#assignments"
                      className="hover:text-white transition-colors"
                    >
                      Assignments
                    </a>
                  </li>
                  <li>
                    <a
                      href="#ecosystem"
                      className="hover:text-white transition-colors"
                    >
                      FAQ & Support
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-3">Resources</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Documentation</li>
                  <li>API Reference</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-3">Contact</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>support@university.edu</li>
                  <li>+234 800 123 4567</li>
                  <li>Student Affairs Office</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2026 AI Academic Assistant. Pilot System. All rights
              reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-gray-400">System Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
