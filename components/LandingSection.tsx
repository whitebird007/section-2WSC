
import React, { useState, useEffect } from 'react';
import { AssetType, AssetMap } from '../types';
import { generateImage } from '../services/geminiService';
import { SmartImage } from './SmartImage';

const LandingSection: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [assets, setAssets] = useState<AssetMap>({
    [AssetType.BACKGROUND_MAIN]: {
      key: AssetType.BACKGROUND_MAIN,
      url: '',
      loading: false,
      prompt: "Abstract background with USA flag theme, deep navy blue and dark red stripes, subtle stars watermark, professional financial website background, cinematic lighting, 8k",
    },
    [AssetType.BG_FLAG_TEXTURE]: {
      key: AssetType.BG_FLAG_TEXTURE,
      url: '',
      loading: false,
      prompt: "Full American flag background, waving, high quality texture, deep blue star field on left, red and white stripes on right, cinematic lighting",
    },
    [AssetType.ICON_ROCKET_BOX]: {
      key: AssetType.ICON_ROCKET_BOX,
      url: '',
      loading: false,
      prompt: "3d render of a shiny gold rocket ship with deep blue fins, flying upwards, isolated on black background, glossy metallic finish, cinematic lighting, luxury financial style, 8k",
    },
    [AssetType.ICON_SHIELD_BOX]: {
      key: AssetType.ICON_SHIELD_BOX,
      url: '',
      loading: false,
      prompt: "3d render of a thick gold security shield with a deep blue center, glossy metallic finish, isolated on black background, cinematic lighting, luxury financial style, 8k",
    },
    [AssetType.ICON_CHART_BOX]: {
      key: AssetType.ICON_CHART_BOX,
      url: '',
      loading: false,
      prompt: "3d render of rising gold bar chart with blue arrow, isometric view, isolated on black background, glossy metallic finish, cinematic lighting, luxury financial style, 8k",
    },
    [AssetType.ICON_ROCKET_FLYING]: {
      key: AssetType.ICON_ROCKET_FLYING,
      url: '',
      loading: false,
      prompt: "White rocket ship taking off, simple clean lines, isolated transparent background",
    },
    [AssetType.ICON_CHART_UP]: {
      key: AssetType.ICON_CHART_UP,
      url: '',
      loading: false,
      prompt: "Gold arrow going up graph icon, metallic gold texture, 3d render, isolated",
    },
    [AssetType.ICON_CLOCK_GOLD]: { 
      key: AssetType.ICON_CLOCK_GOLD, 
      url: '', 
      loading: false, 
      prompt: '3d render icon of a gold and blue stopwatch, metallic, glossy, dark background, isometric view' 
    },
    [AssetType.ICON_DOC_GOLD]: { 
      key: AssetType.ICON_DOC_GOLD, 
      url: '', 
      loading: false, 
      prompt: '3d render icon of a legal document with a gold seal, metallic blue paper, glossy, dark background' 
    },
    [AssetType.ICON_HANDSHAKE_GOLD]: { 
      key: AssetType.ICON_HANDSHAKE_GOLD, 
      url: '', 
      loading: false, 
      prompt: '3d render icon of a gold and blue handshake, metallic, glossy, dark background' 
    },
    [AssetType.ICON_HOURGLASS]: { 
      key: AssetType.ICON_HOURGLASS, 
      url: '', 
      loading: false, 
      prompt: '3d render of a metallic gold hourglass, red sand inside, glossy finish, isolated on white background, hyperrealistic, luxury' 
    },
    [AssetType.ICON_SHIELD_2_3]: { 
      key: AssetType.ICON_SHIELD_2_3, 
      url: '', 
      loading: false, 
      prompt: '3d render of a heavy deep red metal shield, glossy, emblem style, clean front view, isolated, high quality, luxury financial' 
    },
    [AssetType.BG_CARD_TEXTURE]: { 
      key: AssetType.BG_CARD_TEXTURE, 
      url: '', 
      loading: false, 
      prompt: 'American flag background texture, waving, patriotic, faded red white and blue, suitable for text overlay, high quality' 
    },
  });

  useEffect(() => {
    setLoaded(true);
  }, []);

  const generateAssets = async () => {
    const updates = { ...assets };
    Object.keys(updates).forEach(key => {
      // Skip empty prompts
      if (!updates[key].prompt) return;
      updates[key] = { ...updates[key], loading: true };
    });
    setAssets(updates);

    const promises = Object.keys(updates).map(async (key) => {
      const asset = updates[key];
      if (!asset.prompt) return { key, url: '' };

      const isBg = key.includes('BACKGROUND') || key.includes('BG_FLAG') || key.includes('BG_CARD');
      const aspectRatio = isBg ? "16:9" : "1:1";
      
      // Use Nano Banana Pro (gemini-3-pro-image-preview) for background for higher quality
      // Use Nano Banana (gemini-2.5-flash-image) for icons for speed
      const model = (key === AssetType.BACKGROUND_MAIN) ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
      
      const url = await generateImage(asset.prompt, aspectRatio, model);
      return { key, url };
    });

    const results = await Promise.all(promises);

    const finalAssets = { ...assets };
    results.forEach(res => {
      finalAssets[res.key] = {
        ...finalAssets[res.key],
        loading: false,
        url: res.url || '',
      };
    });
    setAssets(finalAssets);
  };

  // Default SVGs to show before generation to avoid blank rectangles
  const renderFallbackIcon = (type: string) => {
    // Gradient Definition for Blue-Gold icons
    const gradientDef = (
        <defs>
            {/* Cleaner Gold Gradient for Main Body - Less Orange/Brown */}
            <linearGradient id="goldRich" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFF0" /> {/* White Gold */}
                <stop offset="40%" stopColor="#FCD34D" /> {/* Light Gold */}
                <stop offset="100%" stopColor="#D97706" /> {/* Deep Gold */}
            </linearGradient>
            
            {/* Darker Gold for edges/depth */}
            <linearGradient id="goldDark" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#92400E" />
            </linearGradient>

            {/* Deep Blue for Contrast/Backgrounds within icons */}
            <linearGradient id="blueDepth" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

             {/* Deep Red for Shield */}
            <linearGradient id="redDepth" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="40%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>

            <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
                <feOffset in="blur" dx="2" dy="5" result="offsetBlur" />
                <feFlood floodColor="#000000" floodOpacity="0.4" result="colorBlur" />
                <feComposite in="colorBlur" in2="offsetBlur" operator="in" />
                <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
    );

    // --- TOP ROW ICONS (3D GOLD & BLUE) ---
    if (type === AssetType.ICON_ROCKET_BOX) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full overflow-visible">
                {gradientDef}
                <g filter="url(#dropShadow)">
                  {/* Fins (Blue Depth) */}
                  <path fill="url(#blueDepth)" stroke="#0f172a" strokeWidth="0.5" d="M12 42 L 4 56 L 20 52 Z" />
                  <path fill="url(#blueDepth)" stroke="#0f172a" strokeWidth="0.5" d="M52 42 L 60 56 L 44 52 Z" />
                  
                  {/* Rocket Body (Gold) */}
                  <ellipse cx="32" cy="30" rx="14" ry="28" fill="url(#goldRich)" />
                  <path fill="url(#goldDark)" fillOpacity="0.2" d="M32 2 C 24 10, 18 20, 18 30 C 18 40, 24 58, 32 58" /> {/* Shadow side */}

                  {/* Window (Blue Glass) */}
                  <circle cx="32" cy="22" r="7" fill="#1e3a8a" stroke="url(#goldRich)" strokeWidth="2" />
                  <circle cx="34" cy="20" r="2" fill="white" fillOpacity="0.6" /> {/* Glint */}

                  {/* Engine Flame */}
                  <path fill="#f59e0b" d="M26 55 L 32 62 L 38 55 Z" />
                </g>
            </svg>
        );
    }
    if (type === AssetType.ICON_SHIELD_BOX) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full overflow-visible">
                 {gradientDef}
                 <g filter="url(#dropShadow)">
                   {/* Shield Back (Blue Depth) */}
                   <path fill="url(#blueDepth)" d="M32 2 L 8 12 V 26 C 8 44, 18 56, 32 62 C 46 56, 56 44, 56 26 V 12 L 32 2 Z" />
                   
                   {/* Gold Rim/Border */}
                   <path fill="none" stroke="url(#goldRich)" strokeWidth="4" d="M32 6 L 12 14 V 26 C 12 41, 20 51, 32 57 C 44 51, 52 41, 52 26 V 14 L 32 6 Z" />
                   
                   {/* Inner Clock Hands (Gold) */}
                   <circle cx="32" cy="30" r="2" fill="url(#goldRich)" />
                   <path stroke="url(#goldRich)" strokeWidth="3" strokeLinecap="round" d="M32 30 L 32 18" />
                   <path stroke="url(#goldRich)" strokeWidth="3" strokeLinecap="round" d="M32 30 L 40 38" />
                 </g>
            </svg>
        );
    }
    if (type === AssetType.ICON_CHART_BOX) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full overflow-visible">
                 {gradientDef}
                 <g filter="url(#dropShadow)">
                   {/* 3D Base (Blue) */}
                   <path fill="url(#blueDepth)" d="M4 50 L 32 60 L 60 50 L 32 40 Z" />

                   {/* Bar 1 (Gold) */}
                   <path fill="url(#goldDark)" d="M12 46 L 22 46 L 22 30 L 12 30 Z" /> {/* Front Face */}
                   <path fill="url(#goldRich)" d="M12 30 L 22 30 L 26 26 L 16 26 Z" /> {/* Top Face */}
                   <path fill="#78350F" d="M22 46 L 26 42 L 26 26 L 22 30 Z" /> {/* Side Face */}

                   {/* Bar 2 (Gold - Higher) */}
                   <path fill="url(#goldDark)" d="M28 48 L 38 48 L 38 20 L 28 20 Z" />
                   <path fill="url(#goldRich)" d="M28 20 L 38 20 L 42 16 L 32 16 Z" />
                   <path fill="#78350F" d="M38 48 L 42 44 L 42 16 L 38 20 Z" />

                   {/* Bar 3 (Gold - Highest) */}
                   <path fill="url(#goldDark)" d="M44 46 L 54 46 L 54 10 L 44 10 Z" />
                   <path fill="url(#goldRich)" d="M44 10 L 54 10 L 58 6 L 48 6 Z" />
                   <path fill="#78350F" d="M54 46 L 58 42 L 58 6 L 54 10 Z" />
                 </g>
            </svg>
        );
    }

    // --- TEXT SECTION ICONS (Updated to Match Gold Theme) ---
    if (type === AssetType.ICON_CLOCK_GOLD) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-full h-full p-0.5 drop-shadow-md">
               {gradientDef}
               <circle cx="12" cy="12" r="9" stroke="url(#goldRich)" strokeWidth="2.5" fill="none" />
               <path stroke="url(#goldRich)" strokeWidth="2.5" strokeLinecap="round" d="M12 7v5l3 3" />
               <path stroke="url(#goldRich)" strokeWidth="2.5" strokeLinecap="round" d="M12 3v-1" />
            </svg>
        );
    }
    if (type === AssetType.ICON_DOC_GOLD) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-full h-full p-0.5 drop-shadow-md">
               {gradientDef}
               <path fill="url(#blueDepth)" stroke="url(#goldRich)" strokeWidth="2" d="M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z" />
               <path stroke="url(#goldRich)" strokeWidth="2" strokeLinecap="round" d="M9 8h6M9 12h6M9 16h4" />
               <circle cx="16" cy="17" r="3" fill="url(#goldRich)" />
            </svg>
        );
    }
    if (type === AssetType.ICON_HANDSHAKE_GOLD) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-full h-full p-0.5 drop-shadow-md">
               {gradientDef}
               <path fill="none" stroke="url(#goldRich)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                 d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" 
               />
            </svg>
        );
    }
    if (type === AssetType.ICON_HOURGLASS) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full drop-shadow-md overflow-visible">
                {gradientDef}
                 <g filter="url(#dropShadow)">
                    {/* Top Bulb */}
                    <path fill="url(#goldRich)" d="M12 6 L 52 6 L 40 28 L 32 28 L 24 28 Z" opacity="0.9"/>
                    <path fill="url(#goldDark)" d="M12 6 H 52 V 10 H 12 Z" />
                    
                    {/* Bottom Bulb */}
                    <path fill="url(#goldRich)" d="M40 36 L 52 58 H 12 L 24 36 H 32 Z" opacity="0.9"/>
                    <path fill="url(#goldDark)" d="M12 58 H 52 V 62 H 12 Z" />

                    {/* Glass Glint */}
                    <path fill="white" fillOpacity="0.3" d="M20 10 L 26 22 L 32 22 Z" />
                    <path fill="white" fillOpacity="0.3" d="M26 42 L 20 54 H 28 Z" />

                    {/* Sand Flow */}
                    <path fill="#FCD34D" d="M31 28 L 31 36 L 33 36 L 33 28 Z" />
                    <path fill="#D97706" d="M26 50 H 38 L 32 40 Z" />
                 </g>
            </svg>
        );
    }
    if (type === AssetType.ICON_SHIELD_2_3) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full drop-shadow-2xl overflow-visible">
                 {gradientDef}
                 <g filter="url(#dropShadow)">
                   {/* Deep Red Body */}
                   <path fill="url(#redDepth)" stroke="url(#goldDark)" strokeWidth="1" d="M32 2 C 16 2, 4 10, 4 20 V 30 C 4 48, 16 58, 32 62 C 48 58, 60 48, 60 30 V 20 C 60 10, 48 2, 32 2 Z" />
                   
                   {/* Inner Rim */}
                   <path fill="none" stroke="url(#goldRich)" strokeWidth="2" opacity="0.8" d="M32 6 C 18 6, 8 12, 8 20 V 30 C 8 45, 18 54, 32 58 C 46 54, 56 45, 56 30 V 20 C 56 12, 46 6, 32 6 Z" />
                   
                   {/* Glossy Reflection */}
                   <path fill="white" fillOpacity="0.15" d="M32 2 C 16 2, 4 10, 4 20 L 32 20 Z" />
                 </g>
            </svg>
        );
    }

    return <div className="w-full h-full bg-blue-500/20 rounded-md"></div>;
  };

  return (
    <div className="relative w-full min-h-screen bg-[#061021] text-white font-sans overflow-hidden flex items-center justify-center p-4 lg:p-8">
      
      {/* --- CSS & Animations --- */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-fade-up {
          opacity: 0;
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }

        .bg-flag-pattern {
          background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 12px);
        }
      `}</style>

      {/* --- Generate Button --- */}
      <div className="absolute top-4 left-4 z-50">
           <button 
              onClick={generateAssets}
              className="bg-blue-600/20 hover:bg-blue-600/40 backdrop-blur-md text-blue-200 text-xs px-4 py-2 rounded-full transition-all flex items-center gap-2 border border-blue-500/30"
           >
              <span className="text-lg">✨</span> Generate Assets (Nano Banana Pro)
           </button>
      </div>

      {/* --- Main Background --- */}
      <div className="absolute inset-0 z-0">
        {/* Deep Blue Base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#051024] via-[#0a1e3f] to-[#3b0707]"></div>
        
        {/* Flag Texture Overlay (CSS Fallback) */}
        {!assets[AssetType.BACKGROUND_MAIN].url && (
             <div className="absolute inset-0 opacity-20 pointer-events-none">
                 {/* Stripes */}
                 <div className="absolute right-0 bottom-0 w-2/3 h-full bg-[repeating-linear-gradient(90deg,transparent,transparent_40px,#b91c1c_40px,#b91c1c_80px)] opacity-10 skew-x-12 mix-blend-overlay"></div>
                 {/* Stars Pattern Area */}
                 <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-flag-pattern opacity-20 mask-image-gradient"></div>
             </div>
        )}
        
        {/* AI Background Image if loaded */}
        {assets[AssetType.BACKGROUND_MAIN].url && (
            <img src={assets[AssetType.BACKGROUND_MAIN].url} className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
        )}
        
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
      </div>

      {/* --- Content Grid --- */}
      <div className="relative z-10 w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* === LEFT COLUMN: Text Content === */}
        <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Title */}
            <div className="anim-fade-up">
              <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-black uppercase leading-[0.9] text-white tracking-tight drop-shadow-xl font-['Oswald']">
                A Smarter, Faster,<br/>
                <span className="text-[#d1d9e6]">More Strategic</span><br/>
                Path to Funding
              </h1>
            </div>

            {/* Blue Icons (Top Row - NO BOX) */}
            <div className="flex gap-8 anim-fade-up delay-100 pl-2">
               {[AssetType.ICON_ROCKET_BOX, AssetType.ICON_SHIELD_BOX, AssetType.ICON_CHART_BOX].map((type, i) => (
                  <div key={i} className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center relative group">
                      <div className="w-full h-full relative z-10 group-hover:scale-110 transition-transform duration-300">
                        <SmartImage 
                          src={assets[type].url} 
                          loading={assets[type].loading} 
                          alt="icon" 
                          className="w-full h-full object-contain !bg-transparent !border-0 !shadow-none"
                          fallbackIcon={renderFallbackIcon(type)} 
                        />
                      </div>
                  </div>
               ))}
            </div>

            {/* Text Points with Icons */}
            <div className="space-y-6 anim-fade-up delay-200 pl-2">
                <div className="flex gap-4 items-start">
                   <div className="w-12 h-12 shrink-0">
                      <SmartImage 
                          src={assets[AssetType.ICON_CLOCK_GOLD].url} 
                          loading={assets[AssetType.ICON_CLOCK_GOLD].loading}
                          alt="Clock"
                          className="w-full h-full object-contain !bg-transparent !border-0"
                          fallbackIcon={renderFallbackIcon(AssetType.ICON_CLOCK_GOLD)}
                      />
                   </div>
                   <div>
                       <h3 className="text-[#c5a059] text-xl font-bold mb-1 font-['Inter']">Don't Wait Years:</h3>
                       <p className="text-gray-300 text-lg leading-snug max-w-lg font-light">Banks prefer aged businesses, but you don't have to wait.</p>
                   </div>
                </div>

                <div className="flex gap-4 items-start">
                   <div className="w-12 h-12 shrink-0">
                      <SmartImage 
                          src={assets[AssetType.ICON_DOC_GOLD].url} 
                          loading={assets[AssetType.ICON_DOC_GOLD].loading}
                          alt="Doc"
                          className="w-full h-full object-contain !bg-transparent !border-0"
                          fallbackIcon={renderFallbackIcon(AssetType.ICON_DOC_GOLD)}
                      />
                   </div>
                   <div>
                       <h3 className="text-[#c5a059] text-xl font-bold mb-1 font-['Inter']">Credit-Ready Solution:</h3>
                       <p className="text-gray-300 text-lg leading-snug max-w-lg font-light">Use an Aged Shelf Corporation — established, structured, and fully compliant.</p>
                   </div>
                </div>

                <div className="flex gap-4 items-start">
                   <div className="w-12 h-12 shrink-0">
                      <SmartImage 
                          src={assets[AssetType.ICON_HANDSHAKE_GOLD].url} 
                          loading={assets[AssetType.ICON_HANDSHAKE_GOLD].loading}
                          alt="Handshake"
                          className="w-full h-full object-contain !bg-transparent !border-0"
                          fallbackIcon={renderFallbackIcon(AssetType.ICON_HANDSHAKE_GOLD)}
                      />
                   </div>
                   <div>
                       <h3 className="text-[#c5a059] text-xl font-bold mb-1 font-['Inter']">Instant Credibility:</h3>
                       <p className="text-gray-300 text-lg leading-snug max-w-lg font-light">Gain the required "Time-In-Business" immediately for faster unsecured credit access.</p>
                   </div>
                </div>
            </div>

            {/* Quote */}
            <div className="pt-4 anim-fade-up delay-300">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 font-['Oswald']">Why Wait Years? Be Ready Now.</h2>
               <p className="text-2xl text-[#c5a059] font-bold opacity-90">
                 "Age unlocks funding opportunities.<br/>
                 Waiting years is optional."
               </p>
            </div>
        </div>

        {/* === RIGHT COLUMN: Stacked Cards === */}
        <div className="lg:col-span-5 flex flex-col gap-6 pt-8 lg:pt-0">
            
            {/* CARD 1: Shield Asset Split - REDESIGNED */}
            <div className="w-full h-44 relative flex items-center anim-fade-up delay-200 pl-2">
               
               {/* 1. SHIELD ASSET (Container for "2-3 Years") - RED & NO BOX */}
               <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[160px] h-[180px] z-20 filter drop-shadow-xl">
                    {/* The Shield Asset Image */}
                    <div className="w-full h-full relative">
                        <SmartImage 
                           src={assets[AssetType.ICON_SHIELD_2_3].url}
                           loading={assets[AssetType.ICON_SHIELD_2_3].loading}
                           alt="Shield"
                           className="w-full h-full object-contain !bg-transparent !border-0"
                           fallbackIcon={renderFallbackIcon(AssetType.ICON_SHIELD_2_3)}
                        />
                        
                        {/* Overlay Text - Updated Typography for Red Shield */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pb-4 pl-1">
                            <span className="text-6xl font-black font-['Oswald'] leading-none drop-shadow-lg text-white">2-3</span>
                            <span className="text-sm font-bold uppercase tracking-widest mt-0 text-white/90 drop-shadow-md">YEARS</span>
                            <span className="text-[10px] font-medium opacity-90 text-white/80">to qualify</span>
                        </div>
                    </div>
               </div>
               
               {/* 2. CONTENT BOX (Right Side with Texture) */}
               <div className="flex-1 h-32 ml-[100px] rounded-r-2xl rounded-l-none pl-14 pr-6 py-3 flex flex-col justify-center relative z-10 shadow-lg border-y border-r border-gray-200/20 overflow-hidden">
                   
                   {/* Background Texture Asset */}
                   <div className="absolute inset-0 z-0">
                       <SmartImage 
                          src={assets[AssetType.BG_CARD_TEXTURE].url}
                          loading={assets[AssetType.BG_CARD_TEXTURE].loading}
                          alt="texture"
                          className="w-full h-full object-cover !bg-transparent !border-0"
                          fallbackIcon={
                              <div className="w-full h-full bg-white relative overflow-hidden">
                                  {/* Faded Flag CSS Pattern Fallback - Full Flag */}
                                  <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_10px,#ef4444_10px,#ef4444_20px)] opacity-[0.08]"></div>
                                  <div className="absolute top-0 left-0 w-[40%] h-[60%] bg-[#1e3a8a] opacity-[0.08] rounded-br-3xl"></div>
                                  
                                  {/* Texture overlay */}
                                  <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-blue-50/30"></div>
                              </div>
                          }
                       />
                       {/* White tint overlay for text readability - Reduced Opacity for Flag Visibility */}
                       <div className="absolute inset-0 bg-white/50 backdrop-blur-[0px]"></div>
                   </div>

                   {/* Content Container */}
                   <div className="relative z-10">
                        {/* Hourglass Icon (Refined) */}
                        <div className="absolute top-0 right-[-8px] w-10 h-10 opacity-100 filter drop-shadow-md">
                            <SmartImage 
                                src={assets[AssetType.ICON_HOURGLASS].url} 
                                loading={assets[AssetType.ICON_HOURGLASS].loading} 
                                alt="hourglass" 
                                className="w-full h-full object-contain !bg-transparent !border-0"
                                fallbackIcon={renderFallbackIcon(AssetType.ICON_HOURGLASS)}
                                />
                        </div>

                        <div className="text-[10px] uppercase font-bold text-[#b49253] tracking-wider mb-0.5">TYPICAL WAIT</div>
                        <h3 className="text-2xl font-bold text-[#0f172a] leading-none mb-2 font-['Oswald']">Years to qualify</h3>
                        <div className="space-y-1">
                                <p className="text-[10px] text-gray-700 leading-tight font-medium">
                                    • Traditional paths require 2-5 years of history
                                </p>
                                <p className="text-[10px] text-gray-700 leading-tight font-medium">
                                    • Growth limited by time barriers
                                </p>
                        </div>
                   </div>
               </div>
            </div>

            {/* CARD 2: Flag + Rocket */}
            <div className="w-full h-44 rounded-[25px] relative overflow-hidden shadow-2xl border-2 border-blue-500/30 anim-fade-up delay-300 group">
                {/* Background - Full Flag Construction */}
                <div className="absolute inset-0 bg-white">
                   {assets[AssetType.BG_FLAG_TEXTURE].url ? (
                      <img src={assets[AssetType.BG_FLAG_TEXTURE].url} className="w-full h-full object-cover opacity-80" />
                   ) : (
                      <div className="w-full h-full relative">
                          {/* Stripes Background */}
                          <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,#bf1b1b_0,#bf1b1b_12px,#f3f4f6_12px,#f3f4f6_24px)] opacity-80"></div>
                          
                          {/* Blue Field with Curve */}
                          <div className="absolute top-0 bottom-0 left-0 w-[60%] bg-[#0f172a]" style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }}>
                              <div className="w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1.5px, transparent 1.5px)', backgroundSize: '14px 14px' }}></div>
                          </div>
                      </div>
                   )}
                   {/* Dark Gradient Overlay for Text Readability */}
                   <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/60 to-transparent mix-blend-multiply"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-center px-8">
                   <div className="flex items-baseline gap-2">
                      <h2 className="text-5xl font-black italic text-white font-['Oswald'] tracking-tighter drop-shadow-lg">INSTANT</h2>
                   </div>
                   <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-widest text-blue-200">WITH SHELF CORP</span>
                      <div className="h-px bg-blue-400/50 flex-1"></div>
                   </div>
                   <h3 className="text-2xl font-bold text-white leading-none mb-1">Time-in-business</h3>
                   <p className="text-blue-100 text-xs font-light max-w-[60%]">Credit Ready solution: ready from day one with established history.</p>

                   {/* Rocket Icon Right */}
                   <div className="absolute right-4 top-1/2 -translate-y-1/2 w-24 h-24 opacity-90 group-hover:scale-110 transition-transform duration-500">
                      <SmartImage 
                          src={assets[AssetType.ICON_ROCKET_FLYING].url} 
                          loading={assets[AssetType.ICON_ROCKET_FLYING].loading} 
                          alt="rocket" 
                          className="w-full h-full object-contain !bg-transparent !border-0" 
                          fallbackIcon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="white" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>}
                      />
                   </div>
                </div>
            </div>

            {/* CARD 3: Gold Border */}
            <div className="w-full h-40 rounded-[25px] bg-gradient-to-br from-[#1e293b] to-[#0f172a] border-[3px] border-[#b49253] shadow-2xl relative overflow-hidden flex items-center p-6 gap-4 anim-fade-up delay-400">
                 <div className="flex-1 z-10">
                    <h3 className="text-2xl font-bold text-white mb-1 font-['Oswald']">Increased Approval Odds</h3>
                    <p className="text-[#b49253] font-bold text-sm uppercase tracking-wide mb-3">Based on proper structure</p>
                    <ul className="text-xs text-gray-300 space-y-1 list-disc pl-4">
                       <li>Significantly higher chance of funding success</li>
                       <li>Lenders favor established, structured corporations</li>
                    </ul>
                 </div>
                 {/* Chart Icon */}
                 <div className="w-16 h-16 rounded-full bg-[#0f172a] border border-[#b49253]/30 flex items-center justify-center shrink-0 shadow-inner z-10">
                     <div className="w-8 h-8">
                        <SmartImage 
                            src={assets[AssetType.ICON_CHART_UP].url} 
                            loading={assets[AssetType.ICON_CHART_UP].loading} 
                            alt="chart" 
                            className="w-full h-full object-contain !bg-transparent !border-0"
                            fallbackIcon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#b49253" className="w-full h-full p-1"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>}
                        />
                     </div>
                 </div>
                 {/* Gold Glow */}
                 <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#b49253] blur-[80px] opacity-20"></div>
            </div>

            {/* CTA BUTTON BAR */}
            <div className="w-full h-20 rounded-2xl bg-gradient-to-r from-[#8a6e38] via-[#e8d08c] to-[#8a6e38] shadow-xl flex items-center justify-between pl-8 pr-3 cursor-pointer hover:scale-[1.01] transition-transform anim-fade-up delay-500 border border-[#ffeeb4]/50">
               <span className="text-[#3f2e10] text-2xl md:text-3xl font-black uppercase font-['Oswald'] tracking-wide">
                 Book Your Strategy Call
               </span>
               <div className="h-14 w-16 bg-[#0f172a] rounded-xl flex items-center justify-center border border-white/10 shadow-inner">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e8d08c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
               </div>
            </div>

        </div>

      </div>
    </div>
  );
};

export default LandingSection;
