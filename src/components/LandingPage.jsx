import React from 'react';
import {
  ArrowRight,
  HeartHandshake,
  Route,
  ShieldCheck,
  MessageCircle,
  ShoppingCart,
  Utensils,
  Pill,
  Hammer,
  Package,
  Leaf,
  Users,
  CheckCircle,
  LogIn,
  UserPlus,
  MapPin
} from 'lucide-react';

const FAVOR_CATEGORIES = [
  {
    icon: ShoppingCart,
    title: 'Groceries',
    desc: 'Pick up weekly staples or a few forgotten ingredients from town.'
  },
  {
    icon: Utensils,
    title: 'Restaurant & Takeaway',
    desc: 'Bring home warm dinner from a local favorite along the commute.'
  },
  {
    icon: Pill,
    title: 'OTC Medicine',
    desc: 'Quick pharmacy stops when a neighbor cannot easily make the trip.'
  },
  {
    icon: Hammer,
    title: 'Tools & Hardware',
    desc: 'Building supplies, spare parts, or hardware errands saved for you.'
  },
  {
    icon: Package,
    title: 'Everyday Favors',
    desc: 'Parcel pickups and other helpful neighbor-to-neighbor errands.'
  }
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: MapPin,
    title: 'Post a Favor',
    desc: 'Describe what you need along with pickup and dropoff areas. It takes less than a minute.'
  },
  {
    step: '02',
    icon: Route,
    title: 'Match on a Daily Commute',
    desc: 'Verified neighbors already driving that route see your request in their feed and volunteer to help.'
  },
  {
    step: '03',
    icon: MessageCircle,
    title: 'Chat & Complete',
    desc: 'Coordinate handoff directly in real-time in-app chat and mark the favor complete once delivered.'
  }
];

const GOALS = [
  {
    icon: Users,
    title: 'Stronger Local Communities',
    desc: 'Living outside busy city centers should not mean running every single errand alone. ByaBudet acts as a modern neighborly bulletin board built on everyday kindness.'
  },
  {
    icon: Leaf,
    title: 'Fewer Empty Car Trips',
    desc: 'Neighbors already commute between villages and towns every day. Sharing small errands along existing drives saves time, fuel, and unnecessary emissions.'
  },
  {
    icon: ShieldCheck,
    title: 'Built on Verified Trust',
    desc: 'Email verification, live camera profile photos, 18+ community guidelines, and in-app reporting help keep every interaction safe, transparent, and local.'
  }
];

export default function LandingPage({ onSignIn, onSignUp, onOpenLegal }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="ByaBudet Logo"
              className="w-11 h-11 object-contain drop-shadow-sm"
            />
            <div className="text-left">
              <span className="block text-xl font-black text-slate-800 tracking-tight leading-none">
                ByaBudet
              </span>
              <span className="block text-[10px] font-bold text-teal-600 uppercase tracking-wider mt-0.5">
                Neighbor to Neighbor
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#what-it-does" className="hover:text-teal-600 transition-colors">
              What It Does
            </a>
            <a href="#how-it-works" className="hover:text-teal-600 transition-colors">
              How It Works
            </a>
            <a href="#our-goal" className="hover:text-teal-600 transition-colors">
              Our Goal
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onSignIn}
              className="px-4 py-2 text-sm font-bold text-teal-700 hover:bg-teal-50 rounded-xl transition-colors"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={onSignUp}
              className="px-4 py-2 text-sm font-bold bg-teal-600 text-white hover:bg-teal-700 rounded-xl shadow-sm transition-colors"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white pt-14 pb-20 sm:pt-20 sm:pb-28 px-5 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-gradient-to-tr from-teal-200/30 to-emerald-200/30 blur-3xl"
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-5 flex items-center justify-center">
            <img
              src="/logo.png"
              alt="ByaBudet"
              className="w-full h-full object-contain drop-shadow-md"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100/80 border border-teal-200 text-teal-800 text-xs sm:text-sm font-bold tracking-wide mb-6">
            <HeartHandshake size={16} className="text-teal-600" />
            Driven by community. Literally.
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
            Everyday favors, carried by neighbors{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
              already heading your way.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
            ByaBudet connects neighbors across towns and villages so daily commuters can pick up
            groceries, pharmacy items, takeaway food, or hardware on trips they are already making —
            no commercial delivery fees, just real local help.
          </p>

          {/* Two Big Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-xl mx-auto">
            <button
              type="button"
              onClick={onSignUp}
              className="flex-1 py-4 sm:py-5 px-8 bg-teal-600 text-white rounded-2xl text-lg font-extrabold hover:bg-teal-700 active:scale-[0.99] transition-all shadow-lg shadow-teal-600/25 flex items-center justify-center gap-2.5"
            >
              <UserPlus size={22} />
              Sign Up
              <ArrowRight size={20} />
            </button>

            <button
              type="button"
              onClick={onSignIn}
              className="flex-1 py-4 sm:py-5 px-8 bg-white text-teal-700 border-2 border-teal-600 rounded-2xl text-lg font-extrabold hover:bg-teal-50 active:scale-[0.99] transition-all shadow-sm flex items-center justify-center gap-2.5"
            >
              <LogIn size={22} />
              Sign In
            </button>
          </div>

          {/* Trust Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle size={16} className="text-emerald-500" />
              Non-profit neighbor platform
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle size={16} className="text-emerald-500" />
              Verified 18+ community
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle size={16} className="text-emerald-500" />
              Route-matched requests & chat
            </span>
          </div>
        </div>
      </section>

      {/* What It Does Section */}
      <section id="what-it-does" className="py-16 sm:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-extrabold text-teal-600 uppercase tracking-widest mb-2">
              What ByaBudet Does
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              A helpful neighbor on every local route
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Need something picked up from the nearest town, or driving home with spare trunk space?
              ByaBudet matches everyday requests with neighbors passing right by.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FAVOR_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-teal-100 transition-all text-left flex flex-col"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-base mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-extrabold text-teal-600 uppercase tracking-widest mb-2">
              How It Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              Simple from request to doorstep
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Set your home area and optional daily commute once, and immediately start giving or
              receiving favors in your neighborhood.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative bg-slate-50/80 rounded-3xl p-7 border border-slate-100 text-left"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-600/20">
                      <Icon size={22} />
                    </div>
                    <span className="text-3xl font-black text-slate-200">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Goal Section */}
      <section id="our-goal" className="py-16 sm:py-24 px-5 sm:px-8 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-extrabold text-teal-400 uppercase tracking-widest mb-2">
              Our Goal
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
              Making rural & small-town life easier, greener, and closer
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              ByaBudet is not a commercial courier company — it is a community-first initiative
              designed to turn everyday drives into meaningful neighborly support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GOALS.map((goal) => {
              const Icon = goal.icon;
              return (
                <div
                  key={goal.title}
                  className="bg-slate-800/80 border border-slate-700/70 rounded-3xl p-7 text-left"
                >
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/15 border border-teal-400/20 text-teal-400 flex items-center justify-center mb-5">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2.5">{goal.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{goal.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-gradient-to-br from-teal-600 to-emerald-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            Ready to join your local ByaBudet community?
          </h2>
          <p className="text-teal-50 text-base sm:text-lg mb-9 leading-relaxed">
            Create your verified account in minutes, or sign in to check requests along your route today.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-lg mx-auto">
            <button
              type="button"
              onClick={onSignUp}
              className="flex-1 py-4 px-8 bg-white text-teal-700 rounded-2xl text-lg font-extrabold hover:bg-teal-50 active:scale-[0.99] transition-all shadow-lg flex items-center justify-center gap-2.5"
            >
              <UserPlus size={22} />
              Sign Up
            </button>

            <button
              type="button"
              onClick={onSignIn}
              className="flex-1 py-4 px-8 bg-teal-700/50 text-white border-2 border-white/80 rounded-2xl text-lg font-extrabold hover:bg-teal-700/80 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5"
            >
              <LogIn size={22} />
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="ByaBudet" className="w-7 h-7 object-contain" />
            <span className="font-bold text-slate-700">ByaBudet</span>
            <span className="text-slate-300">|</span>
            <span>Driven by community.</span>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-teal-600 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-teal-600 transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
