// // "use client";

// // import { useState } from "react";
// // import { Heart, Sparkles, RotateCcw } from "lucide-react";
// // import confetti from "canvas-confetti";

// // export default function ScratchReveal() {
// //   const [dartThrown, setDartThrown] = useState(false);
// //   const [revealed, setRevealed] = useState(false);

// //   const weddingColors = [
// //     "#64172D",
// //     "#8E263E",
// //     "#C5A15C",
// //     "#E8D5A3",
// //     "#FFF8ED",
// //   ];

// //   const throwDart = () => {
// //     if (dartThrown || revealed) return;
// //     setDartThrown(true);
// //   };

// //   const handleDartHit = () => {
// //     if (revealed) return;

// //     setRevealed(true);

// //     confetti({
// //       particleCount: 150,
// //       spread: 100,
// //       startVelocity: 38,
// //       gravity: 0.9,
// //       ticks: 220,
// //       colors: weddingColors,
// //       origin: { x: 0.5, y: 0.5 },
// //     });

// //     setTimeout(() => {
// //       confetti({
// //         particleCount: 75,
// //         angle: 60,
// //         spread: 70,
// //         origin: { x: 0, y: 0.65 },
// //         colors: weddingColors,
// //       });

// //       confetti({
// //         particleCount: 75,
// //         angle: 120,
// //         spread: 70,
// //         origin: { x: 1, y: 0.65 },
// //         colors: weddingColors,
// //       });
// //     }, 250);

// //     setTimeout(() => {
// //       confetti({
// //         particleCount: 90,
// //         spread: 140,
// //         startVelocity: 28,
// //         origin: { x: 0.5, y: 0.65 },
// //         colors: weddingColors,
// //       });
// //     }, 600);
// //   };

// //   const resetReveal = () => {
// //     setDartThrown(false);
// //     setRevealed(false);
// //   };

// //   return (
// //     <section className="relative isolate overflow-hidden bg-[#FFF8ED] px-5 py-24 md:px-8 md:py-32">
// //       {/* Background atmosphere */}
// //       <div className="pointer-events-none absolute inset-0">
// //         <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#C5A15C]/10 blur-[110px]" />
// //         <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#64172D]/10 blur-[110px]" />

// //         <div
// //           className="absolute inset-0 opacity-[0.045]"
// //           style={{
// //             backgroundImage:
// //               "radial-gradient(#806020 0.7px, transparent 0.7px)",
// //             backgroundSize: "22px 22px",
// //           }}
// //         />

// //         <span className="absolute left-[8%] top-[16%] font-serif text-3xl text-[#C5A15C]/40">
// //           ✦
// //         </span>
// //         <span className="absolute right-[9%] top-[25%] font-serif text-4xl text-[#C5A15C]/40">
// //           ✧
// //         </span>
// //         <span className="absolute bottom-[18%] left-[12%] font-serif text-3xl text-[#C5A15C]/40">
// //           ✧
// //         </span>
// //         <span className="absolute bottom-[12%] right-[12%] font-serif text-3xl text-[#C5A15C]/40">
// //           ✦
// //         </span>
// //       </div>

// //       {/* Main content */}
// //       <div className="relative z-10 mx-auto max-w-5xl text-center">

// //         {/* Section eyebrow */}
// //         <div className="mb-5 flex items-center justify-center gap-3">
// //           <span className="h-px w-10 bg-[#C5A15C] md:w-16" />
// //           <span className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#A17B3C] md:text-[10px]">
// //             A Special Moment
// //           </span>
// //           <span className="h-px w-10 bg-[#C5A15C] md:w-16" />
// //         </div>

// //         {/* Heading */}
// //         <h2 className="font-calligraphy text-5xl leading-tight text-[#64172D] md:text-7xl">
// //           A Little Surprise
// //         </h2>

// //         <div className="my-6 flex items-center justify-center gap-3">
// //           <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
// //           <Heart
// //             size={16}
// //             fill="#C5A15C"
// //             className="text-[#C5A15C]"
// //           />
// //           <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
// //         </div>

// //         <p className="font-body text-[10px] font-medium uppercase tracking-[0.32em] text-[#64172D]/65 md:text-xs">
// //           Something beautiful awaits you
// //         </p>

// //         {/* Dartboard stage */}
// //         <div className="relative mx-auto mt-12 flex aspect-square w-[min(88vw,440px)] items-center justify-center md:mt-14">

// //           {/* Ambient glow */}
// //           <div className="absolute inset-[8%] rounded-full bg-[#C5A15C]/25 blur-[55px]" />

// //           {/* Decorative outer rings */}
// //           <div className="absolute inset-[5%] rounded-full border border-[#C5A15C]/25" />
// //           <div className="absolute inset-[9%] rounded-full border border-dashed border-[#C5A15C]/35" />

// //           {/* Heart board */}
// //           <div className="relative z-10 w-full drop-shadow-[0_25px_35px_rgba(75,16,34,0.25)]">
// //             <svg
// //               viewBox="0 0 400 360"
// //               className="h-auto w-full overflow-visible"
// //               fill="none"
// //               xmlns="http://www.w3.org/2000/svg"
// //             >
// //               <defs>
// //                 <clipPath id="heartBoardClip">
// //                   <path d="M200 345 C170 318 18 205 18 112 C18 12 130 -12 200 78 C270 -12 382 12 382 112 C382 205 230 318 200 345 Z" />
// //                 </clipPath>

// //                 <linearGradient
// //                   id="boardGold"
// //                   x1="0"
// //                   y1="0"
// //                   x2="1"
// //                   y2="1"
// //                 >
// //                   <stop offset="0%" stopColor="#FFF0C2" />
// //                   <stop offset="35%" stopColor="#D8B66A" />
// //                   <stop offset="70%" stopColor="#B58A3B" />
// //                   <stop offset="100%" stopColor="#806020" />
// //                 </linearGradient>

// //                 <radialGradient id="boardCenter">
// //                   <stop offset="0%" stopColor="#A83A50" />
// //                   <stop offset="65%" stopColor="#741B32" />
// //                   <stop offset="100%" stopColor="#4B1022" />
// //                 </radialGradient>

// //                 <linearGradient
// //                   id="boardHighlight"
// //                   x1="0"
// //                   y1="0"
// //                   x2="1"
// //                   y2="1"
// //                 >
// //                   <stop offset="0%" stopColor="#FFF8ED" />
// //                   <stop offset="100%" stopColor="#E8D5A3" />
// //                 </linearGradient>

// //                 <filter id="softShadow">
// //                   <feGaussianBlur stdDeviation="3" />
// //                 </filter>
// //               </defs>

// //               {/* Heart silhouette */}
// //               <path
// //                 d="M200 345 C170 318 18 205 18 112 C18 12 130 -12 200 78 C270 -12 382 12 382 112 C382 205 230 318 200 345 Z"
// //                 fill="url(#boardGold)"
// //                 stroke="#806020"
// //                 strokeWidth="5"
// //               />

// //               <g clipPath="url(#heartBoardClip)">
// //                 <rect width="400" height="360" fill="#64172D" />

// //                 <circle
// //                   cx="200"
// //                   cy="160"
// //                   r="165"
// //                   fill="url(#boardHighlight)"
// //                   stroke="#B58A3B"
// //                   strokeWidth="5"
// //                 />

// //                 <circle
// //                   cx="200"
// //                   cy="160"
// //                   r="137"
// //                   fill="#64172D"
// //                   stroke="#E8D5A3"
// //                   strokeWidth="5"
// //                 />

// //                 <circle
// //                   cx="200"
// //                   cy="160"
// //                   r="108"
// //                   fill="#E8D5A3"
// //                   stroke="#B58A3B"
// //                   strokeWidth="5"
// //                 />

// //                 <circle
// //                   cx="200"
// //                   cy="160"
// //                   r="78"
// //                   fill="#8E263E"
// //                   stroke="#FFF0C2"
// //                   strokeWidth="5"
// //                 />

// //                 <circle
// //                   cx="200"
// //                   cy="160"
// //                   r="49"
// //                   fill="url(#boardCenter)"
// //                   stroke="#D8B66A"
// //                   strokeWidth="5"
// //                 />

// //                 <circle
// //                   cx="200"
// //                   cy="160"
// //                   r="19"
// //                   fill="#C5A15C"
// //                   stroke="#FFF0C2"
// //                   strokeWidth="4"
// //                 />

// //                 <circle
// //                   cx="200"
// //                   cy="160"
// //                   r="6"
// //                   fill="#FFF8ED"
// //                 />
// //               </g>

// //               {/* Outer metallic border */}
// //               <path
// //                 d="M200 345 C170 318 18 205 18 112 C18 12 130 -12 200 78 C270 -12 382 12 382 112 C382 205 230 318 200 345 Z"
// //                 fill="none"
// //                 stroke="#FFF0C2"
// //                 strokeWidth="5"
// //               />

// //               {/* Inner highlight */}
// //               <path
// //                 d="M200 331 C166 303 34 201 34 112 C34 30 126 5 200 94 C274 5 366 30 366 112 C366 201 234 303 200 331 Z"
// //                 fill="none"
// //                 stroke="#FFF8ED"
// //                 strokeWidth="1.5"
// //                 opacity="0.55"
// //               />
// //             </svg>

// //             {/* Invitation reveal */}
// //             <div
// //               className={`absolute inset-0 z-20 flex items-center justify-center px-8 text-center transition-all duration-1000 ${
// //                 revealed
// //                   ? "scale-100 opacity-100"
// //                   : "pointer-events-none scale-75 opacity-0"
// //               }`}
// //             >
// //               <div className="relative w-[88%] max-w-[310px] rounded-sm border border-[#C5A15C] bg-[#FFF8ED] px-5 py-7 shadow-[0_20px_55px_rgba(75,16,34,0.35)] ring-4 ring-[#D8B66A]/30 md:px-8 md:py-9">

// //                 <div className="pointer-events-none absolute inset-1 border border-[#C5A15C]/35" />

// //                 <div className="relative">
// //                   <Sparkles
// //                     size={19}
// //                     className="mx-auto mb-3 text-[#C5A15C]"
// //                   />

// //                   <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
// //                     You&apos;re Invited
// //                   </p>

// //                   <div className="my-4 flex items-center justify-center gap-2">
// //                     <span className="h-px w-8 bg-[#C5A15C]" />
// //                     <Heart
// //                       size={13}
// //                       fill="#C5A15C"
// //                       className="text-[#C5A15C]"
// //                     />
// //                     <span className="h-px w-8 bg-[#C5A15C]" />
// //                   </div>

// //                   <p className="font-heading text-lg font-semibold tracking-wide text-[#4B1022] md:text-xl">
// //                     28th February, 2027
// //                   </p>

// //                   <p className="mt-2 font-body text-xs tracking-[0.2em] text-[#8E263E]">
// //                     SUNDAY
// //                   </p>

// //                   <div className="mx-auto my-4 h-px w-12 bg-[#C5A15C]/70" />

// //                   <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#A17B3C]">
// //                     Save the Date
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Flying dart */}
// //           {!revealed && (
// //             <button
// //               type="button"
// //               onClick={throwDart}
// //               disabled={dartThrown}
// //               aria-label="Throw the dart to reveal the wedding date"
// //               className={`absolute bottom-[4%] left-[4%] z-30 rounded-full p-1 transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15C] ${
// //                 dartThrown
// //                   ? "pointer-events-none dart-flight"
// //                   : "animate-bounce"
// //               }`}
// //               onAnimationEnd={() => {
// //                 if (dartThrown) handleDartHit();
// //               }}
// //             >
// //               <svg
// //                 viewBox="0 0 120 100"
// //                 className="h-24 w-28 drop-shadow-xl md:h-28 md:w-32"
// //                 fill="none"
// //               >
// //                 <path
// //                   d="M18 83 L84 24"
// //                   stroke="#806020"
// //                   strokeWidth="8"
// //                   strokeLinecap="round"
// //                 />
// //                 <path
// //                   d="M18 83 L84 24"
// //                   stroke="#F9E7A0"
// //                   strokeWidth="3"
// //                   strokeLinecap="round"
// //                 />
// //                 <path
// //                   d="M84 24 L109 8 L96 39 Z"
// //                   fill="#64172D"
// //                   stroke="#C5A15C"
// //                   strokeWidth="2"
// //                 />
// //                 <path
// //                   d="M18 83 L3 56 L34 62 Z"
// //                   fill="#8E263E"
// //                   stroke="#D8B66A"
// //                   strokeWidth="2"
// //                 />
// //                 <path
// //                   d="M18 83 L44 96 L39 66 Z"
// //                   fill="#C5A15C"
// //                   stroke="#806020"
// //                   strokeWidth="2"
// //                 />
// //                 <path
// //                   d="M43 59 L50 66 M52 51 L59 58 M61 43 L68 50"
// //                   stroke="#FFF0C2"
// //                   strokeWidth="2"
// //                 />
// //               </svg>
// //             </button>
// //           )}

// //           {/* Reveal sparkle */}
// //           {revealed && (
// //             <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
// //               <Sparkles
// //                 className="animate-ping text-[#FFF0C2]"
// //                 size={60}
// //               />
// //             </div>
// //           )}
// //         </div>

// //         {/* Instructions */}
// //         <div className="mt-8 min-h-[75px]">
// //           {!dartThrown && !revealed && (
// //             <>
// //               <p className="font-calligraphy text-2xl text-[#64172D] md:text-3xl">
// //                 A moment of magic awaits...
// //               </p>
// //               <p className="mt-3 font-body text-[10px] tracking-wide text-[#806020]/80 md:text-xs">
// //                 Click the golden dart to unveil your invitation
// //               </p>
// //             </>
// //           )}

// //           {dartThrown && !revealed && (
// //             <p className="animate-pulse text-[10px] font-medium uppercase tracking-[0.3em] text-[#8E263E]">
// //               A little magic is on its way...
// //             </p>
// //           )}

// //           {revealed && (
// //             <>
// //               <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
// //                 We can&apos;t wait to celebrate with you!
// //               </p>

// //               <button
// //                 type="button"
// //                 onClick={resetReveal}
// //                 className="mt-5 inline-flex items-center gap-2 border border-[#C5A15C]/60 px-5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#64172D] transition-all duration-300 hover:bg-[#64172D] hover:text-[#FFF8ED]"
// //               >
// //                 <RotateCcw size={12} />
// //                 Play Again
// //               </button>
// //             </>
// //           )}
// //         </div>

// //         {/* Bottom ornament */}
// //         <div className="mt-12 flex items-center justify-center gap-4">
// //           <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
// //           <span className="rotate-45 border border-[#C5A15C] p-1" />
// //           <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
// //         </div>
// //       </div>

// //       {/* Animation styles */}
// //       <style jsx>{`
// //         .dart-flight {
// //           animation: dartThrow 850ms cubic-bezier(0.25, 0.8, 0.25, 1)
// //             forwards;
// //         }

// //         @keyframes dartThrow {
// //           0% {
// //             left: 4%;
// //             bottom: 4%;
// //             transform: rotate(-15deg) scale(1);
// //           }

// //           45% {
// //             transform: rotate(10deg) scale(1.15);
// //           }

// //           100% {
// //             left: 50%;
// //             bottom: 50%;
// //             transform: translate(-50%, 50%) rotate(0deg) scale(0.8);
// //           }
// //         }

// //         @media (prefers-reduced-motion: reduce) {
// //           .dart-flight {
// //             animation-duration: 150ms;
// //           }
// //         }
// //       `}</style>
// //     </section>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import { Heart, Sparkles, RotateCcw } from "lucide-react";
// import confetti from "canvas-confetti";

// export default function ScratchReveal() {
//   const [revealed, setRevealed] = useState(false);

//   const weddingColors = [
//     "#64172D",
//     "#8E263E",
//     "#C5A15C",
//     "#E8D5A3",
//     "#FFF8ED",
//   ];

//   const handleReveal = () => {
//     if (revealed) return;

//     setRevealed(true);

//     confetti({
//       particleCount: 85,
//       spread: 75,
//       startVelocity: 28,
//       gravity: 0.9,
//       ticks: 160,
//       colors: weddingColors,
//       origin: { x: 0.5, y: 0.55 },
//     });
//   };

//   const resetReveal = () => setRevealed(false);

//   return (
//     <section className="relative isolate overflow-hidden bg-[#FFF8ED] px-5 py-24 md:px-8 md:py-32">

//       {/* Background atmosphere */}
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#C5A15C]/10 blur-[110px]" />
//         <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#64172D]/10 blur-[110px]" />

//         <div
//           className="absolute inset-0 opacity-[0.045]"
//           style={{
//             backgroundImage:
//               "radial-gradient(#806020 0.7px, transparent 0.7px)",
//             backgroundSize: "22px 22px",
//           }}
//         />

//         <span className="absolute left-[8%] top-[16%] font-serif text-3xl text-[#C5A15C]/40">
//           ✦
//         </span>
//         <span className="absolute right-[9%] top-[25%] font-serif text-4xl text-[#C5A15C]/40">
//           ✧
//         </span>
//         <span className="absolute bottom-[18%] left-[12%] font-serif text-3xl text-[#C5A15C]/40">
//           ✧
//         </span>
//         <span className="absolute bottom-[12%] right-[12%] font-serif text-3xl text-[#C5A15C]/40">
//           ✦
//         </span>
//       </div>

//       {/* Main content */}
//       <div className="relative z-10 mx-auto max-w-5xl text-center">

//         {/* Eyebrow */}
//         <div className="mb-5 flex items-center justify-center gap-3">
//           <span className="h-px w-10 bg-[#C5A15C] md:w-16" />
//           <span className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#A17B3C] md:text-[10px]">
//             A Special Moment
//           </span>
//           <span className="h-px w-10 bg-[#C5A15C] md:w-16" />
//         </div>

//         {/* Heading */}
//         {/* <h2 className="font-calligraphy text-5xl leading-tight text-[#64172D] md:text-7xl">
//           A Little Surprise
//         </h2> */}

//         <div className="my-6 flex items-center justify-center gap-3">
//           <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
//           <Heart size={16} fill="#C5A15C" className="text-[#C5A15C]" />
//           <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
//         </div>

//         <p className="font-body text-[10px] font-medium uppercase tracking-[0.32em] text-[#64172D]/65 md:text-xs">
//           Something beautiful awaits you
//         </p>

//         {/* Golden Heart Reveal */}

// {/* Red Tap-to-Reveal Box */}
// <div className="relative mx-auto mt-14 flex aspect-square w-[min(85vw,360px)] items-center justify-center">

//   {/* Ambient glow */}
//   <div className="absolute inset-[15%] rounded-full bg-[#8E263E]/20 blur-[65px]" />

//   {/* Decorative rings */}
//   <div className="absolute inset-[8%] rounded-full border border-[#C5A15C]/30" />
//   <div className="absolute inset-[13%] rounded-full border border-dashed border-[#C5A15C]/35" />

//   {!revealed && (
//     <button
//       type="button"
//       onClick={handleReveal}
//       aria-label="Tap to reveal wedding invitation"
//       className="group relative z-20 flex h-[230px] w-[230px] flex-col items-center justify-center overflow-hidden rounded-xl border-[3px] border-[#C5A15C] bg-gradient-to-br from-[#A52A43] via-[#7B142B] to-[#4B1022] shadow-[0_20px_50px_rgba(75,16,34,0.35)] transition-all duration-500 hover:scale-105 hover:shadow-[0_25px_60px_rgba(75,16,34,0.45)] active:scale-95 md:h-[260px] md:w-[260px]"
//     >
//       {/* Inner gold border */}
//       <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#E8D5A3]/50" />

//       {/* Decorative texture */}
//       <div className="pointer-events-none absolute inset-0 opacity-10"
//         style={{
//           backgroundImage: "radial-gradient(#FFF8ED 1px, transparent 1px)",
//           backgroundSize: "12px 12px",
//         }}
//       />

//       <Sparkles size={30} className="relative mb-5 text-[#E8D5A3]" />

//       <span className="relative font-calligraphy text-4xl text-[#FFF8ED]">
//         A Surprise
//       </span>

//       <span className="relative mt-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#E8D5A3]">
//         Tap to Reveal
//       </span>

//       <Sparkles size={20} className="absolute bottom-5 right-6 text-[#D8B66A]" />
//       <Sparkles size={16} className="absolute left-6 top-6 text-[#D8B66A]" />
//     </button>
//   )}

//   {/* Invitation Reveal */}
//   {revealed && (
//     <div className="relative z-20 w-full animate-heart-reveal px-3">
//       <div className="relative mx-auto w-[90%] max-w-[310px] rounded-sm border border-[#C5A15C] bg-[#FFF8ED] px-5 py-8 shadow-[0_20px_55px_rgba(75,16,34,0.30)] ring-4 ring-[#D8B66A]/30 md:px-8 md:py-10">

//         <div className="pointer-events-none absolute inset-1 border border-[#C5A15C]/35" />

//         <div className="relative">
//           <Sparkles size={19} className="mx-auto mb-3 text-[#C5A15C]" />

//           <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
//             You&apos;re Invited
//           </p>

//           <div className="my-4 flex items-center justify-center gap-2">
//             <span className="h-px w-8 bg-[#C5A15C]" />
//             <Heart size={13} fill="#C5A15C" className="text-[#C5A15C]" />
//             <span className="h-px w-8 bg-[#C5A15C]" />
//           </div>

//           <p className="font-heading text-lg font-semibold tracking-wide text-[#4B1022] md:text-xl">
//             27th &amp; 28th
//           </p>

//           <p className="mt-1 font-heading text-lg font-semibold tracking-wide text-[#4B1022]">
//             February, 2027
//           </p>

//           <div className="mx-auto my-4 h-px w-12 bg-[#C5A15C]/70" />

//           <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#A17B3C]">
//             Two Days of Love &amp; Celebration
//           </p>

//           <p className="mt-3 font-body text-[10px] tracking-widest text-[#8E263E]">
//             SAVE THE DATE
//           </p>
//         </div>
//       </div>
//     </div>
//   )}
// </div>

//         {/* Instructions */}
//         <div className="mt-8 min-h-[75px]">

//           {!revealed && (
//             <>
//               <p className="font-calligraphy text-4xl text-[#64172D] md:text-4xl">
//                 A moment of magic awaits...
//               </p>

//               {/* <p className="mt-3 font-body text-[10px] tracking-wide text-[#806020]/80 md:text-xs">
//                 Tap the heart to unveil your invitation
//               </p> */}
//             </>
//           )}

//           {revealed && (
//             <>
//               <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
//                 We can&apos;t wait to celebrate with you!
//               </p>

//               <button
//                 type="button"
//                 onClick={resetReveal}
//                 className="mt-5 inline-flex items-center gap-2 border border-[#C5A15C]/60 px-5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#64172D] transition-all duration-300 hover:bg-[#64172D] hover:text-[#FFF8ED]"
//               >
//                 <RotateCcw size={12} />
//                 Play Again
//               </button>
//             </>
//           )}
//         </div>

//         {/* Bottom ornament */}
//         <div className="mt-12 flex items-center justify-center gap-4">
//           <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
//           <span className="rotate-45 border border-[#C5A15C] p-1" />
//           <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
//         </div>
//       </div>

//       {/* Reveal animation */}
//       <style jsx>{`
//         @keyframes heartReveal {
//           0% {
//             opacity: 0;
//             transform: scale(0.65);
//           }
//           65% {
//             opacity: 1;
//             transform: scale(1.06);
//           }
//           100% {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }

//         .animate-heart-reveal {
//           animation: heartReveal 650ms cubic-bezier(.2,.8,.2,1) forwards;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .animate-heart-reveal {
//             animation: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

// "use client";

// import { useState } from "react";
// import {
//   Heart,
//   Sparkles,
//   RotateCcw,
//   Flower2,
// } from "lucide-react";
// import confetti from "canvas-confetti";

// export default function ScratchReveal() {
//   const [revealed, setRevealed] = useState(false);

//   const weddingColors = [
//     "#64172D",
//     "#8E263E",
//     "#C5A15C",
//     "#E8D5A3",
//     "#FFF8ED",
//   ];

//   const roseShape = confetti.shapeFromText({
//   text: "🌹",
//   scalar: 2,
// });

// const handleReveal = () => {
//   if (revealed) return;

//   setRevealed(true);

//   const roseConfetti = {
//     shapes: ["circle", "square", roseShape],
//     scalar: 1.4,
//     colors: [
//       "#64172D",
//       "#8E263E",
//       "#C5A15C",
//       "#E8D5A3",
//       "#FFF8ED",
//     ],
//   };

//   // Grand celebration
//   confetti({
//     ...roseConfetti,
//     particleCount: 150,
//     spread: 110,
//     startVelocity: 38,
//     gravity: 0.9,
//     ticks: 220,
//     origin: { x: 0.5, y: 0.55 },
//   });

//   // Romantic rose showers from both sides
//   setTimeout(() => {
//     confetti({
//       ...roseConfetti,
//       particleCount: 65,
//       angle: 60,
//       spread: 75,
//       startVelocity: 35,
//       origin: { x: 0, y: 0.65 },
//     });

//     confetti({
//       ...roseConfetti,
//       particleCount: 65,
//       angle: 120,
//       spread: 75,
//       startVelocity: 35,
//       origin: { x: 1, y: 0.65 },
//     });
//   }, 250);

//   // Final romantic shower
//   setTimeout(() => {
//     confetti({
//       ...roseConfetti,
//       particleCount: 100,
//       spread: 150,
//       startVelocity: 25,
//       gravity: 0.75,
//       ticks: 260,
//       origin: { x: 0.5, y: 0.6 },
//     });
//   }, 650);
// };

//   const resetReveal = () => setRevealed(false);

//   return (
//     <section className="relative isolate overflow-hidden bg-[#FFF8ED] py-24 md:px-8 md:py-32">

//       {/* Background atmosphere */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">

//         <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#C5A15C]/15 blur-[120px]" />

//         <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#64172D]/10 blur-[120px]" />

//         <div
//           className="absolute inset-0 opacity-[0.035]"
//           style={{
//             backgroundImage:
//               "radial-gradient(#806020 0.7px, transparent 0.7px)",
//             backgroundSize: "20px 20px",
//           }}
//         />

//         <span className="absolute left-[8%] top-[15%] font-serif text-4xl text-[#C5A15C]/40">
//           ✦
//         </span>

//         <span className="absolute right-[10%] top-[22%] font-serif text-3xl text-[#C5A15C]/40">
//           ✧
//         </span>

//         <span className="absolute bottom-[15%] left-[12%] font-serif text-3xl text-[#C5A15C]/40">
//           ✧
//         </span>

//         <span className="absolute bottom-[12%] right-[12%] font-serif text-4xl text-[#C5A15C]/40">
//           ✦
//         </span>
//       </div>

//       {/* Main content */}
//       <div className="relative z-10 mx-auto max-w-5xl text-center">

//         {/* Eyebrow */}
//         <div className="mb-5 flex items-center justify-center gap-4">
//           <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]" />

//           <span className="font-body text-[9px] font-semibold uppercase tracking-[0.42em] text-[#A17B3C] md:text-[10px]">
//             A Celebration of Love
//           </span>

//           <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]" />
//         </div>

//         {/* Heading */}
//         <h2 className="font-calligraphy text-5xl leading-tight text-[#64172D] md:text-7xl">
//           A Little Surprise
//         </h2>

//         <div className="my-6 flex items-center justify-center gap-3">
//           <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />

//           <Heart
//             size={16}
//             fill="#C5A15C"
//             className="text-[#C5A15C]"
//           />

//           <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
//         </div>

//         <p className="font-body text-[10px] font-medium uppercase tracking-[0.32em] text-[#64172D]/65 md:text-xs">
//           An invitation wrapped in love
//         </p>

//         {/* Invitation stage */}
//         <div className="relative mx-auto mt-14 flex min-h-[390px] w-full max-w-[390px] items-center justify-center md:mt-16 md:min-h-[440px]">

//           {/* Ambient glow */}
//           <div className="absolute inset-[10%] rounded-full bg-[#C5A15C]/20 blur-[65px]" />

//           {/* Decorative outer rings */}
//           <div className="absolute inset-[3%] rounded-full border border-[#C5A15C]/25" />

//           <div className="absolute inset-[7%] rounded-full border border-dashed border-[#C5A15C]/35" />

//           {/* Invitation card revealed underneath */}
//           <div
//             className={`relative z-10 w-[84%] max-w-[320px] transition-all duration-1000 ${
//               revealed
//                 ? "scale-100 opacity-100"
//                 : "pointer-events-none scale-75 opacity-0"
//             }`}
//           >
//             <div className="relative overflow-hidden border border-[#C5A15C] bg-[#FFF8ED] px-5 py-10 shadow-[0_25px_65px_rgba(75,16,34,0.22)] ring-4 ring-[#D8B66A]/20 md:px-8 md:py-12">

//               {/* Inner border */}
//               <div className="pointer-events-none absolute inset-2 border border-[#C5A15C]/40" />

//               {/* Corner ornaments */}
//               <span className="absolute left-4 top-3 text-xl text-[#C5A15C]">
//                 ❧
//               </span>

//               <span className="absolute right-4 top-3 -scale-x-100 text-xl text-[#C5A15C]">
//                 ❧
//               </span>

//               <span className="absolute bottom-3 left-4 -rotate-90 text-xl text-[#C5A15C]">
//                 ❧
//               </span>

//               <span className="absolute bottom-3 right-4 rotate-90 text-xl text-[#C5A15C]">
//                 ❧
//               </span>

//               <div className="relative">

//                 <Flower2
//                   size={25}
//                   strokeWidth={1}
//                   className="mx-auto mb-4 text-[#C5A15C]"
//                 />

//                 <p className="mt-4 font-calligraphy text-4xl text-[#64172D] md:text-5xl">
//                   You&apos;re Invited
//                 </p>

//                 <div className="my-5 flex items-center justify-center gap-3">
//                   <span className="h-px w-8 bg-[#C5A15C]" />

//                   <Heart
//                     size={13}
//                     fill="#C5A15C"
//                     className="text-[#C5A15C]"
//                   />

//                   <span className="h-px w-8 bg-[#C5A15C]" />
//                 </div>

//                 <p className="font-heading text-2xl font-semibold tracking-wide text-[#4B1022]">
//                   27th &amp; 28th
//                 </p>

//                 <p className="mt-2 font-heading text-lg tracking-[0.12em] text-[#64172D]">
//                   FEBRUARY 2027
//                 </p>

//                 <div className="mx-auto my-5 h-px w-16 bg-[#C5A15C]/70" />

//                 <p className="font-body text-[9px] font-medium uppercase leading-relaxed tracking-[0.22em] text-[#A17B3C]">
//                   Two Days of Love
//                   <br />
//                   &amp; Celebration
//                 </p>

//                 <p className="mt-5 font-calligraphy text-2xl text-[#64172D]">
//                   Save the Date
//                 </p>

//                 <div className="mt-4 flex items-center justify-center gap-2 text-[#C5A15C]">
//                   <span className="h-px w-8 bg-[#C5A15C]/50" />
//                   <Sparkles size={13} />
//                   <span className="h-px w-8 bg-[#C5A15C]/50" />
//                 </div>

//               </div>
//             </div>
//           </div>

//           {/* Luxury maroon reveal cover */}
//           {!revealed && (
//             <button
//               type="button"
//               onClick={handleReveal}
//               aria-label="Tap to reveal the wedding invitation"
//               className="group absolute inset-[8%] z-20 flex flex-col items-center justify-center overflow-hidden rounded-sm border border-[#C5A15C] bg-gradient-to-br from-[#81243B] via-[#64172D] to-[#3F0B1C] px-5 shadow-[0_25px_65px_rgba(75,16,34,0.35)] transition-all duration-700 hover:scale-[1.025] hover:shadow-[0_30px_75px_rgba(75,16,34,0.45)] active:scale-[0.98]"
//             >

//               {/* Gold double frame */}
//               <div className="pointer-events-none absolute inset-2 border border-[#E8D5A3]/70" />

//               <div className="pointer-events-none absolute inset-4 border border-[#C5A15C]/35" />

//               {/* Subtle texture */}
//               <div
//                 className="pointer-events-none absolute inset-0 opacity-[0.12]"
//                 style={{
//                   backgroundImage:
//                     "radial-gradient(#E8D5A3 0.7px, transparent 0.7px)",
//                   backgroundSize: "13px 13px",
//                 }}
//               />

//               {/* Soft light */}
//               <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-[#E8D5A3]/10 blur-[65px]" />

//               {/* Top ornament */}
//               <div className="relative mb-7 flex items-center gap-3 text-[#D8B66A]">
//                 <span className="h-px w-9 bg-[#C5A15C]/70" />
//                 <Flower2 size={26} strokeWidth={1} />
//                 <span className="h-px w-9 bg-[#C5A15C]/70" />
//               </div>

//               <p className="relative font-body text-[9px] uppercase tracking-[0.4em] text-[#E8D5A3]">
//                 A special invitation
//               </p>

//               <p className="relative mt-5 font-calligraphy text-5xl text-[#FFF8ED] md:text-6xl">
//                 A Surprise
//               </p>

//               <div className="relative my-6 flex items-center gap-3">
//                 <span className="h-px w-8 bg-[#C5A15C]/60" />

//                 <Sparkles
//                   size={17}
//                   className="text-[#E8D5A3] transition-transform duration-500 group-hover:rotate-45"
//                 />

//                 <span className="h-px w-8 bg-[#C5A15C]/60" />
//               </div>

//               {/* Tap action */}
//               <span className="relative inline-flex items-center gap-3 border border-[#D8B66A]/70 px-7 py-3.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#FFF0C2] transition-all duration-500 group-hover:bg-[#C5A15C]/15">
//                 <Heart size={12} fill="currentColor" />
//                 Tap to Reveal
//               </span>

//               <p className="relative mt-7 font-body text-[8px] uppercase tracking-[0.3em] text-[#E8D5A3]/60">
//                 A moment of magic awaits
//               </p>

//               {/* Corner decorations */}
//               <span className="absolute left-7 top-7 text-xl text-[#D8B66A]/70">
//                 ✦
//               </span>

//               <span className="absolute right-7 top-7 text-xl text-[#D8B66A]/70">
//                 ✧
//               </span>

//               <span className="absolute bottom-7 left-7 text-xl text-[#D8B66A]/70">
//                 ✧
//               </span>

//               <span className="absolute bottom-7 right-7 text-xl text-[#D8B66A]/70">
//                 ✦
//               </span>

//             </button>
//           )}
//         </div>

//         {/* Message below card */}
//         <div className="mt-9 min-h-[20px]">

//           {!revealed && (
//             <>
//               <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
//                 A Moment of Magic Awaits...
//               </p>

//             </>
//           )}

//           {revealed && (
//             <>
//               <p className="animate-heart-reveal font-calligraphy text-3xl text-[#64172D] md:text-4xl">
//                 We can&apos;t wait to celebrate with you!
//               </p>

//               <button
//                 type="button"
//                 onClick={resetReveal}
//                 className="mt-5 inline-flex items-center gap-2 border border-[#C5A15C]/60 px-5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#64172D] transition-all duration-300 hover:bg-[#64172D] hover:text-[#FFF8ED]"
//               >
//                 <RotateCcw size={12} />
//                 Reveal Again
//               </button>
//             </>
//           )}

//         </div>

//         {/* Bottom ornament */}
//         <div className="mt-12 flex items-center justify-center gap-4">
//           <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
//           <span className="rotate-45 border border-[#C5A15C] p-1" />
//           <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
//         </div>

//       </div>

//       {/* Animation */}
//       <style jsx>{`
//         @keyframes heartReveal {
//           0% {
//             opacity: 0;
//             transform: scale(0.75) translateY(12px);
//           }

//           70% {
//             opacity: 1;
//             transform: scale(1.04) translateY(0);
//           }

//           100% {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }

//         .animate-heart-reveal {
//           animation: heartReveal 850ms cubic-bezier(.2,.8,.2,1) forwards;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .animate-heart-reveal {
//             animation: none;
//           }
//         }
//       `}</style>

//     </section>
//   );
// }

"use client";

import { useState } from "react";
import { Heart, Sparkles, RotateCcw, Flower2 } from "lucide-react";
import RosePetals from "./RosePetals";

export default function ScratchReveal() {
  const [revealed, setRevealed] = useState(false);
  const [petals, setPetals] = useState([]);

  const handleReveal = () => {
    if (revealed) return;

    setRevealed(true);

    const newPetals = Array.from({ length: 70 }, (_, i) => {
      const side = i % 2 === 0 ? "left" : "right";

      return {
        id: i,
        side,
        left: side === "left" ? -3 : 103,
        top: 25 + Math.random() * 45,
        size: 13 + Math.random() * 19,
        delay: Math.random() * 0.8,
        duration: 3.5 + Math.random() * 2.5,
        rotation: Math.random() * 360,
        travel: 180 + Math.random() * 380,
        fall: 150 + Math.random() * 350,
        color: Math.random() > 0.35 ? "red" : "pink",
      };
    });

    setPetals(newPetals);
  };

  const resetReveal = () => {
    setRevealed(false);
    setPetals([]);
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8ED] px-5 py-24 md:px-8 md:py-32">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#C5A15C]/15 blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#64172D]/10 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#806020 0.7px, transparent 0.7px)",
            backgroundSize: "20px 20px",
          }}
        />

        <span className="absolute left-[8%] top-[15%] font-serif text-4xl text-[#C5A15C]/40">
          ✦
        </span>

        <span className="absolute right-[10%] top-[22%] font-serif text-3xl text-[#C5A15C]/40">
          ✧
        </span>

        <span className="absolute bottom-[15%] left-[12%] font-serif text-3xl text-[#C5A15C]/40">
          ✧
        </span>

        <span className="absolute bottom-[12%] right-[12%] font-serif text-4xl text-[#C5A15C]/40">
          ✦
        </span>
      </div>

      {/* Realistic falling rose petals */}
      {/* Rose petal confetti burst */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {/* {revealed &&
          petals.map((petal) => {
            const direction = petal.side === "left" ? 1 : -1;

            return (
              <div
                key={petal.id}
                className="rose-petal absolute"
                style={{
                  left: `${petal.left}%`,
                  top: `${petal.top}%`,
                  width: `${petal.size}px`,
                  height: `${petal.size * 1.4}px`,
                  animationDelay: `${petal.delay}s`,
                  animationDuration: `${petal.duration}s`,
                  "--petal-x": `${petal.travel * direction}px`,
                  "--petal-y": `${petal.fall}px`,
                  "--petal-rotation": `${petal.rotation}deg`,
                }}
              >
                <svg
                  viewBox="0 0 40 56"
                  width="100%"
                  height="100%"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id={`petal-gradient-${petal.id}`}
                      x1="5"
                      y1="5"
                      x2="35"
                      y2="52"
                      gradientUnits="userSpaceOnUse"
                    >
                      {petal.color === "red" ? (
                        <>
                          <stop offset="0%" stopColor="#F17A86" />
                          <stop offset="35%" stopColor="#C52D48" />
                          <stop offset="75%" stopColor="#8B1633" />
                          <stop offset="100%" stopColor="#510D25" />
                        </>
                      ) : (
                        <>
                          <stop offset="0%" stopColor="#FFE0E3" />
                          <stop offset="35%" stopColor="#EFA3AE" />
                          <stop offset="75%" stopColor="#D66C83" />
                          <stop offset="100%" stopColor="#A83E5A" />
                        </>
                      )}
                    </linearGradient>

                    <linearGradient
                      id={`petal-highlight-${petal.id}`}
                      x1="8"
                      y1="5"
                      x2="30"
                      y2="45"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".65" />
                      <stop
                        offset="45%"
                        stopColor="#FFFFFF"
                        stopOpacity=".12"
                      />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M20 2 C29 7 39 18 37 30 C36 41 27 50 20 54 C13 50 4 41 3 30 C1 18 11 7 20 2Z"
                    fill={`url(#petal-gradient-${petal.id})`}
                  />

                  <path
                    d="M20 4 C27 10 33 19 32 29 C31 37 26 44 20 49 C15 40 12 30 14 20 C15 13 17 8 20 4Z"
                    fill={`url(#petal-highlight-${petal.id})`}
                  />

                  <path
                    d="M20 8 C19 22 20 37 20 49"
                    stroke="#FFE5E7"
                    strokeOpacity=".3"
                    strokeWidth=".7"
                    strokeLinecap="round"
                  />

                  <path
                    d="M20 2 C29 7 39 18 37 30 C36 41 27 50 20 54"
                    stroke="#FFFFFF"
                    strokeOpacity=".2"
                    strokeWidth=".65"
                  />
                </svg>
              </div>
            );
          })} */}
          {revealed && <RosePetals key="confetti-reveal" />}
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Eyebrow */}
        <div className="mb-5 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]" />

          <span className="font-body text-[9px] font-semibold uppercase tracking-[0.42em] text-[#A17B3C] md:text-[10px]">
            A Celebration of Love
          </span>

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]" />
        </div>

        {/* Heading */}
        <h2 className="font-calligraphy text-5xl leading-tight text-[#64172D] md:text-7xl">
          A Little Surprise
        </h2>

        <div className="my-6 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />

          <Heart size={16} fill="#C5A15C" className="text-[#C5A15C]" />

          <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
        </div>

        <p className="font-body text-[10px] font-medium uppercase tracking-[0.32em] text-[#64172D]/65 md:text-xs">
          An invitation wrapped in love
        </p>

        {/* Invitation stage */}
        <div className="relative mx-auto mt-14 flex min-h-[390px] w-full max-w-[390px] items-center justify-center md:mt-16 md:min-h-[440px]">
          {/* Ambient glow */}
          <div className="absolute inset-[10%] rounded-full bg-[#C5A15C]/20 blur-[65px]" />

          {/* Decorative outer rings */}
          <div className="absolute inset-[3%] rounded-full border border-[#C5A15C]/25" />

          <div className="absolute inset-[7%] rounded-full border border-dashed border-[#C5A15C]/35" />

          {/* Revealed invitation */}
          <div
            className={`relative z-10 w-[84%] max-w-[320px] transition-all duration-1000 ${
              revealed
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-75 opacity-0"
            }`}
          >
            <div className="relative overflow-hidden border border-[#C5A15C] bg-[#FFF8ED] px-5 py-10 shadow-[0_25px_65px_rgba(75,16,34,0.22)] ring-4 ring-[#D8B66A]/20 md:px-8 md:py-12">
              {/* Inner border */}
              <div className="pointer-events-none absolute inset-2 border border-[#C5A15C]/40" />

              {/* Corner ornaments */}
              <span className="absolute left-4 top-3 text-xl text-[#C5A15C]">
                ❧
              </span>

              <span className="absolute right-4 top-3 -scale-x-100 text-xl text-[#C5A15C]">
                ❧
              </span>

              <span className="absolute bottom-3 left-4 -rotate-90 text-xl text-[#C5A15C]">
                ❧
              </span>

              <span className="absolute bottom-3 right-4 rotate-90 text-xl text-[#C5A15C]">
                ❧
              </span>

              <div className="relative">
                <Flower2
                  size={25}
                  strokeWidth={1}
                  className="mx-auto mb-4 text-[#C5A15C]"
                />

                <p className="font-body text-[9px] uppercase tracking-[0.35em] text-[#A17B3C]">
                  With love and blessings
                </p>

                <p className="mt-4 font-calligraphy text-4xl text-[#64172D] md:text-5xl">
                  You&apos;re Invited
                </p>

                <div className="my-5 flex items-center justify-center gap-3">
                  <span className="h-px w-8 bg-[#C5A15C]" />

                  <Heart size={13} fill="#C5A15C" className="text-[#C5A15C]" />

                  <span className="h-px w-8 bg-[#C5A15C]" />
                </div>

                <p className="font-heading text-2xl font-semibold tracking-wide text-[#4B1022]">
                  27th &amp; 28th
                </p>

                <p className="mt-2 font-heading text-lg tracking-[0.12em] text-[#64172D]">
                  FEBRUARY 2027
                </p>

                <div className="mx-auto my-5 h-px w-16 bg-[#C5A15C]/70" />

                <p className="font-body text-[9px] font-medium uppercase leading-relaxed tracking-[0.22em] text-[#A17B3C]">
                  Two Days of Love
                  <br />
                  &amp; Celebration
                </p>

                <p className="mt-5 font-calligraphy text-2xl text-[#64172D]">
                  Save the Date
                </p>

                <div className="mt-4 flex items-center justify-center gap-2 text-[#C5A15C]">
                  <span className="h-px w-8 bg-[#C5A15C]/50" />
                  <Sparkles size={13} />
                  <span className="h-px w-8 bg-[#C5A15C]/50" />
                </div>
              </div>
            </div>
          </div>

          {/* Luxury maroon reveal cover */}
          {!revealed && (
            <button
              type="button"
              onClick={handleReveal}
              aria-label="Tap to reveal the wedding invitation"
              className="group absolute inset-[8%] z-20 flex flex-col items-center justify-center overflow-hidden rounded-sm border border-[#C5A15C] bg-gradient-to-br from-[#81243B] via-[#64172D] to-[#3F0B1C] px-5 shadow-[0_25px_65px_rgba(75,16,34,0.35)] transition-all duration-700 hover:scale-[1.025] hover:shadow-[0_30px_75px_rgba(75,16,34,0.45)] active:scale-[0.98]"
            >
              {/* Gold double frame */}
              <div className="pointer-events-none absolute inset-2 border border-[#E8D5A3]/70" />

              <div className="pointer-events-none absolute inset-4 border border-[#C5A15C]/35" />

              {/* Subtle texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "radial-gradient(#E8D5A3 0.7px, transparent 0.7px)",
                  backgroundSize: "13px 13px",
                }}
              />

              {/* Soft light */}
              <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-[#E8D5A3]/10 blur-[65px]" />

              {/* Top ornament */}
              <div className="relative mb-7 flex items-center gap-3 text-[#D8B66A]">
                <span className="h-px w-9 bg-[#C5A15C]/70" />
                <Flower2 size={26} strokeWidth={1} />
                <span className="h-px w-9 bg-[#C5A15C]/70" />
              </div>

              <p className="relative font-body text-[9px] uppercase tracking-[0.4em] text-[#E8D5A3]">
                A special invitation
              </p>

              <p className="relative mt-5 font-calligraphy text-5xl text-[#FFF8ED] md:text-6xl">
                A Surprise
              </p>

              <div className="relative my-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#C5A15C]/60" />

                <Sparkles
                  size={17}
                  className="text-[#E8D5A3] transition-transform duration-500 group-hover:rotate-45"
                />

                <span className="h-px w-8 bg-[#C5A15C]/60" />
              </div>

              {/* Tap action */}
              <span className="relative inline-flex items-center gap-3 border border-[#D8B66A]/70 px-7 py-3.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#FFF0C2] transition-all duration-500 group-hover:bg-[#C5A15C]/15">
                <Heart size={12} fill="currentColor" />
                Tap to Reveal
              </span>

              <p className="relative mt-7 font-body text-[8px] uppercase tracking-[0.3em] text-[#E8D5A3]/60">
                A moment of magic awaits
              </p>

              {/* Corner decorations */}
              <span className="absolute left-7 top-7 text-xl text-[#D8B66A]/70">
                ✦
              </span>

              <span className="absolute right-7 top-7 text-xl text-[#D8B66A]/70">
                ✧
              </span>

              <span className="absolute bottom-7 left-7 text-xl text-[#D8B66A]/70">
                ✧
              </span>

              <span className="absolute bottom-7 right-7 text-xl text-[#D8B66A]/70">
                ✦
              </span>
            </button>
          )}
        </div>

        {/* Message below card */}
        <div className="mt-9 min-h-[75px]">
          {!revealed && (
            <>
              <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
                Something beautiful awaits...
              </p>

              <p className="mt-3 font-body text-[9px] uppercase tracking-[0.25em] text-[#806020]/75">
                Tap the invitation to unveil your special dates
              </p>
            </>
          )}

          {revealed && (
            <>
              <p className="animate-heart-reveal font-calligraphy text-3xl text-[#64172D] md:text-4xl">
                We can&apos;t wait to celebrate with you!
              </p>

              <button
                type="button"
                onClick={resetReveal}
                className="mt-5 inline-flex items-center gap-2 border border-[#C5A15C]/60 px-5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#64172D] transition-all duration-300 hover:bg-[#64172D] hover:text-[#FFF8ED]"
              >
                <RotateCcw size={12} />
                Reveal Again
              </button>
            </>
          )}
        </div>

        {/* Bottom ornament */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
          <span className="rotate-45 border border-[#C5A15C] p-1" />
          <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes heartReveal {
          0% {
            opacity: 0;
            transform: scale(0.75) translateY(12px);
          }

          70% {
            opacity: 1;
            transform: scale(1.04) translateY(0);
          }

          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-heart-reveal {
          animation: heartReveal 850ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        @keyframes roseFall {
          0% {
            transform: translate3d(0, -5vh, 0) rotate(var(--petal-rotation))
              scale(0.8);
            opacity: 0;
          }

          10% {
            opacity: 0.95;
          }

          50% {
            transform: translate3d(calc(var(--petal-drift) * 0.5), 50vh, 0)
              rotate(calc(var(--petal-rotation) + 180deg)) scale(1);
          }

          100% {
            transform: translate3d(var(--petal-drift), 110vh, 0)
              rotate(calc(var(--petal-rotation) + 420deg)) scale(0.75);
            opacity: 0;
          }
        }

        .rose-petal {
          animation-name: roseFall;
          animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
          animation-fill-mode: both;
          will-change: transform, opacity;
          filter: drop-shadow(0 3px 4px rgba(75, 16, 34, 0.16));
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-heart-reveal,
          .rose-petal {
            animation: none;
          }
        }

        @keyframes roseBurst {
          0% {
            opacity: 0;
            transform: translate3d(0, 0, 0) rotate(var(--petal-rotation))
              scale(0.4);
          }

          12% {
            opacity: 1;
          }

          45% {
            opacity: 1;
            transform: translate3d(
                calc(var(--petal-x) * 0.65),
                calc(var(--petal-y) * 0.35),
                0
              )
              rotate(calc(var(--petal-rotation) + 180deg)) scale(1);
          }

          75% {
            opacity: 0.95;
            transform: translate3d(
                calc(var(--petal-x) * 0.9),
                calc(var(--petal-y) * 0.8),
                0
              )
              rotate(calc(var(--petal-rotation) + 300deg)) scale(0.9);
          }

          100% {
            opacity: 0;
            transform: translate3d(var(--petal-x), var(--petal-y), 0)
              rotate(calc(var(--petal-rotation) + 480deg)) scale(0.65);
          }
        }

        .rose-petal {
          animation-name: roseBurst;
          animation-timing-function: cubic-bezier(0.15, 0.65, 0.35, 1);
          animation-fill-mode: both;
          will-change: transform, opacity;
          filter: drop-shadow(0 3px 4px rgba(75, 16, 34, 0.16));
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-heart-reveal,
          .rose-petal {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}


