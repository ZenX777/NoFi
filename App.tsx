/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ChevronRight, Zap, Coins, Globe, ShieldCheck, 
  ArrowRightLeft, Wallet, TrendingUp, ArrowRight
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import AIChat from './components/AIChat';
import { MarketAsset } from './types';

// Mock Data
const MARKETS: MarketAsset[] = [
  { symbol: 'ETH', name: 'Ethereum', apy: 8.2, tvl: '$45M' },
  { symbol: 'SOL', name: 'Solana', apy: 12.4, tvl: '$32M' },
  { symbol: 'USDC', name: 'USD Coin', apy: 6.1, tvl: '$51M' },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Gasless Transactions",
    desc: "Stop paying for blockspace. Our meta-transaction layer handles all fees instantly."
  },
  {
    icon: Coins,
    title: "Yield-Covered Fees",
    desc: "Your staked collateral generates yield. We use that yield to subsidize your gas costs."
  },
  {
    icon: Globe,
    title: "Multi-Chain",
    desc: "Seamlessly trade across Ethereum, Solana, and L2s without bridging friction."
  },
  {
    icon: ShieldCheck,
    title: "Audited Security",
    desc: "Battle-tested smart contracts audited by top firms. Non-custodial by default."
  }
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) setJoined(true);
  };
  
  return (
    <div className="relative min-h-screen text-white selection:bg-[#4fb7b3] selection:text-black cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />
      <AIChat />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-8 py-6 mix-blend-difference">
        <div className="font-heading text-xl md:text-2xl font-bold tracking-tighter text-white cursor-default z-50 flex items-center gap-2">
          <span>NoFi</span>
          <span className="text-[10px] bg-white text-black px-1.5 py-0.5 rounded font-mono">BETA</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 text-sm font-bold tracking-widest uppercase">
          {['Features', 'How it Works', 'Markets'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
              className="hover:text-[#a8fbd3] transition-colors text-white cursor-pointer bg-transparent border-none"
              data-hover="true"
            >
              {item}
            </button>
          ))}
        </div>
        <button 
          onClick={() => scrollToSection('markets')}
          className="hidden md:inline-flex items-center gap-2 border border-white px-6 py-3 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 text-white cursor-pointer bg-transparent"
          data-hover="true"
        >
          <Wallet className="w-4 h-4" />
          Connect
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50 relative w-10 h-10 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#31326f]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Features', 'How it Works', 'Markets'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
                className="text-3xl font-heading font-bold text-white hover:text-[#a8fbd3] transition-colors uppercase bg-transparent border-none"
              >
                {item}
              </button>
            ))}
            <button 
              className="mt-8 border border-white px-10 py-4 text-sm font-bold tracking-widest uppercase bg-white text-black"
            >
              Launch App
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header className="relative h-[100svh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden px-4 pt-16">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center w-full max-w-6xl pb-16"
        >
           {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-3 text-[10px] md:text-xs font-mono text-[#a8fbd3] tracking-[0.2em] uppercase mb-6 bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm border border-white/5"
          >
            <span className="w-2 h-2 bg-[#4fb7b3] rounded-full animate-pulse"/>
            <span>Protocol Live on Mainnet</span>
          </motion.div>

          {/* Main Title */}
          <div className="relative w-full flex flex-col justify-center items-center mb-6">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-black tracking-tighter leading-[0.9] text-center">
              Trade. Stake. <br />
              <GradientText text="No Gas Fees." className="mt-2" />
            </h1>
            
            {/* Background Orb */}
            <motion.div 
               className="absolute -z-20 w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] bg-[#4fb7b3]/10 blur-[60px] md:blur-[80px] rounded-full pointer-events-none will-change-transform top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
               animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.3, 0.5, 0.3] }}
               transition={{ duration: 8, repeat: Infinity }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-base md:text-xl font-light max-w-2xl mx-auto text-gray-300 leading-relaxed mb-8 md:mb-10 px-4"
          >
            The first DeFi protocol that eliminates gas fees by covering them through staking yields from your locked assets.
          </motion.p>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1, duration: 1 }}
             className="flex flex-col sm:flex-row gap-4 w-full md:w-auto px-4 sm:px-0"
          >
            <button className="bg-white text-black px-8 py-4 font-bold tracking-widest uppercase hover:bg-[#a8fbd3] transition-colors w-full sm:w-auto text-sm md:text-base" data-hover="true">
              Launch App
            </button>
            <button className="border border-white/30 text-white px-8 py-4 font-bold tracking-widest uppercase hover:bg-white/10 transition-colors w-full sm:w-auto text-sm md:text-base" data-hover="true">
              Read Docs
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-12 md:mt-16 grid grid-cols-2 gap-6 md:gap-20 text-center w-full px-4"
          >
            <div className="bg-white/5 md:bg-transparent rounded-xl p-4 md:p-0">
              <div className="text-2xl md:text-4xl font-heading font-bold text-white">$128M+</div>
              <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest mt-1">Total Value Locked</div>
            </div>
            <div className="bg-white/5 md:bg-transparent rounded-xl p-4 md:p-0">
              <div className="text-2xl md:text-4xl font-heading font-bold text-[#4fb7b3]">$4.2M+</div>
              <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest mt-1">Gas Fees Saved</div>
            </div>
          </motion.div>

        </motion.div>

        {/* MARQUEE */}
        <div className="absolute bottom-0 left-0 w-full py-3 bg-black text-white z-20 overflow-hidden border-t border-white/10">
          <motion.div 
            className="flex w-fit will-change-transform"
            animate={{ x: "-50%" }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {[0, 1, 2, 3].map((key) => (
              <div key={key} className="flex whitespace-nowrap shrink-0 items-center">
                <span className="mx-4 text-xs font-mono text-[#4fb7b3]">ETH/USD <span className="text-white ml-2">$2,840.21</span></span>
                <span className="mx-4 text-xs font-mono text-[#4fb7b3]">SOL/USD <span className="text-white ml-2">$145.80</span></span>
                <span className="mx-4 text-xs font-mono text-[#4fb7b3]">GAS <span className="text-white ml-2">0 GWEI</span></span>
                <span className="mx-4 text-xs font-mono text-[#a8fbd3] opacity-50">/// NOFI PROTOCOL ///</span>
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* FEATURES SECTION */}
      <section id="features" className="relative z-10 py-16 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-24 text-center md:text-left">
             <h2 className="text-3xl md:text-6xl font-heading font-bold uppercase leading-none mb-4">
              Protocol <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Features</span>
            </h2>
            <div className="h-1 w-20 bg-[#4fb7b3] mx-auto md:mx-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-md group hover:bg-white/10 transition-colors duration-300 rounded-xl md:rounded-none"
              >
                <div className="w-12 h-12 bg-[#4fb7b3]/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-[#4fb7b3]" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="relative z-10 py-16 md:py-32 bg-black/20 backdrop-blur-sm border-y border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-6xl font-heading font-bold mb-6">
              The <GradientText text="Zero-Gas" /> Engine
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
              Our smart contracts automatically direct yield generated from your collateral to cover network costs in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#4fb7b3]/50 to-transparent z-0" />
            
            {/* Connecting Line for Mobile */}
            <div className="md:hidden absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#4fb7b3]/50 to-transparent -translate-x-1/2 z-0" />

            {[
              { title: "Stake Assets", desc: "Lock ETH, SOL, or stablecoins into the protocol vault.", icon: Wallet },
              { title: "Generate Yield", desc: "Protocol earns ~8-12% APY via safe staking strategies.", icon: TrendingUp },
              { title: "Trade Free", desc: "Accrued yield pays for gas. You transact with 0 fees.", icon: ArrowRightLeft },
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center bg-[#31326f] md:bg-transparent py-4 md:py-0 rounded-xl md:rounded-none shadow-xl md:shadow-none border border-white/5 md:border-none">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-[#31326f] border-2 border-[#4fb7b3] rounded-full flex items-center justify-center mb-6 md:mb-8 shadow-[0_0_20px_rgba(79,183,179,0.3)]">
                  <step.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
                <div className="text-[#4fb7b3] font-mono text-xs md:text-sm tracking-widest mb-2">STEP 0{i+1}</div>
                <h3 className="text-xl md:text-2xl font-bold font-heading mb-3">{step.title}</h3>
                <p className="text-gray-400 text-sm max-w-xs px-4 md:px-0">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARKETS / APY SECTION */}
      <section id="markets" className="relative z-10 py-16 md:py-32 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 md:mb-12">
            <div className="w-full text-center md:text-left">
               <h2 className="text-3xl md:text-7xl font-heading font-bold text-white mb-2">Markets</h2>
               <p className="text-[#a8fbd3] font-mono uppercase tracking-widest text-xs md:text-base">Live Yield Opportunities</p>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 p-4 md:p-6 border-b border-white/10 text-[10px] md:text-xs font-bold tracking-widest uppercase text-gray-500">
              <div className="col-span-2 md:col-span-1">Asset</div>
              <div className="text-right md:text-left">APY</div>
              <div className="hidden md:block">TVL</div>
              <div className="col-span-1 text-right">Action</div>
            </div>

            {MARKETS.map((asset, i) => (
              <motion.div
                key={asset.symbol}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="grid grid-cols-4 p-4 md:p-6 border-b border-white/5 items-center hover:bg-white/5 transition-colors group"
              >
                <div className="col-span-2 md:col-span-1 flex items-center gap-3 md:gap-4">
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-black text-xs md:text-base ${i === 0 ? 'bg-purple-400' : i === 1 ? 'bg-teal-400' : 'bg-blue-400'}`}>
                    {asset.symbol[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm md:text-lg">{asset.name}</div>
                    <div className="text-[10px] md:text-xs text-gray-400">{asset.symbol}</div>
                  </div>
                </div>
                
                <div className="text-right md:text-left text-[#a8fbd3] font-mono text-lg md:text-2xl font-bold">
                  {asset.apy}%
                </div>
                
                <div className="hidden md:block font-mono text-gray-300">
                  {asset.tvl}
                </div>
                
                <div className="col-span-1 text-right">
                  <button className="bg-transparent border border-white/20 hover:bg-white hover:text-black text-white px-3 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all" data-hover="true">
                    Stake
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 md:mt-12 text-center">
            <button className="text-gray-400 hover:text-white flex items-center gap-2 mx-auto text-xs md:text-sm uppercase tracking-widest group" data-hover="true">
              View all 24 markets 
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 pt-16 md:pt-20 pb-12 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6">Stay Updated</h2>
              <p className="text-gray-400 mb-8 max-w-md text-sm md:text-base">Join our waitlist for early access to L2 features and governance token drops.</p>
              
              {!joined ? (
                <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-2 max-w-md">
                  <input 
                    type="email" 
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-[#4fb7b3] transition-colors font-mono"
                    required
                  />
                  <button type="submit" className="bg-[#4fb7b3] text-black px-6 py-3 font-bold uppercase tracking-wider hover:bg-[#3da09c] transition-colors" data-hover="true">
                    Join
                  </button>
                </form>
              ) : (
                <div className="text-[#a8fbd3] font-mono flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#a8fbd3] rounded-full animate-pulse" />
                  Address Registered. Welcome to NoFi.
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="font-bold uppercase tracking-widest mb-6 text-gray-500 text-xs">Protocol</h4>
                <ul className="space-y-4">
                  {['Governance', 'Documentation', 'Bug Bounty', 'Audits'].map(item => (
                    <li key={item}><a href="#" className="hover:text-[#4fb7b3] transition-colors">{item}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest mb-6 text-gray-500 text-xs">Community</h4>
                <ul className="space-y-4">
                  {['Discord', 'Twitter', 'Telegram', 'Blog'].map(item => (
                    <li key={item}><a href="#" className="hover:text-[#4fb7b3] transition-colors">{item}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-gray-500 font-mono">
            <div className="mb-4 md:mb-0">© 2025 NoFi Protocol. All rights reserved.</div>
            <div className="flex gap-6">
               <a href="#" className="hover:text-white">Privacy</a>
               <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;