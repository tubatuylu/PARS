export default function ParsLogo() {
  return (
    <div className="flex items-center">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Main Silhouette (P shape) - Clouded Leopard Base */}
        <path d="M14 44V18C14 8 22 4 30 5C38 6 44 13 44 22C44 32 36 36 28 36H22V44H14Z" fill="#C89F70"/>
        
        {/* Jaw Cutout to emphasize P shape */}
        <path d="M44 22C44 22 36 26 36 31C36 36 44 36 44 36V22Z" fill="white"/>
        
        {/* Muzzle */}
        <path d="M36 20C40 20 43 21 44 22C44 22 36 26 36 31C33 31 30 29 28 26C28 23 31 20 36 20Z" fill="#E8DCC8"/>
        
        {/* Nose */}
        <path d="M44 22C45 23 43 24 41 25C40 25 38 24 38 22C38 21 41 21 44 22Z" fill="#D48A80"/>
        
        {/* Eye */}
        <path d="M28 15C30 13 34 14 36 16C34 17 30 17 28 15Z" fill="#1A110B"/>
        <circle cx="32" cy="15.5" r="1.5" fill="#E5A93A"/>
        <circle cx="32" cy="15.5" r="0.8" fill="#1A110B"/>
        
        {/* Ear */}
        <path d="M18 8C16 3 22 1 26 5C24 8 20 9 18 8Z" fill="#1A110B"/>
        <path d="M20 7C19 4 23 3 25 5C24 6 22 7 20 7Z" fill="#C89F70"/>

        {/* Clouded Leopard Markings */}
        {/* Neck Stripes */}
        <path d="M14 12C18 14 22 18 22 24L19 24C19 19 16 15 14 14V12Z" fill="#1A110B"/>
        <path d="M14 20C17 22 19 26 19 30L16 30C16 27 14 24 14 22V20Z" fill="#1A110B"/>
        
        {/* Cheek Stripes */}
        <path d="M22 22C26 24 30 24 34 23L33 25C29 26 24 26 21 24L22 22Z" fill="#1A110B"/>
        <path d="M20 26C24 28 28 28 32 27L31 29C27 30 22 30 19 28L20 26Z" fill="#1A110B"/>
        
        {/* Cloud Spot on Stem */}
        <path d="M15 34C19 33 21 35 21 39C21 43 19 44 15 44V41C17 41 18 40 18 39C18 37 17 36 15 36V34Z" fill="#1A110B"/>
        <path d="M15 36C17 36 18 37 18 39C18 40 17 41 15 41V36Z" fill="#9E744A"/>
        
        {/* Upper neck cloud */}
        <path d="M22 16C25 15 27 17 27 20C27 23 24 24 22 24V22C23 22 24 21 24 20C24 18 23 17 22 17V16Z" fill="#1A110B"/>
        <path d="M22 17.5C23.5 17 25 18 25 20C25 21.5 23.5 22.5 22 22.5V17.5Z" fill="#9E744A"/>
        
        {/* Forehead spots */}
        <circle cx="26" cy="10" r="1.5" fill="#1A110B"/>
        <circle cx="30" cy="11" r="1" fill="#1A110B"/>
        <circle cx="22" cy="14" r="1.5" fill="#1A110B"/>
        
        {/* Whiskers */}
        <path d="M36 26L46 28" stroke="#E8DCC8" strokeWidth="0.75" strokeLinecap="round"/>
        <path d="M35 28L44 32" stroke="#E8DCC8" strokeWidth="0.75" strokeLinecap="round"/>
      </svg>
      <span 
        className="text-[42px] font-black tracking-tighter -ml-1"
        style={{
          background: 'linear-gradient(135deg, #1A110B 0%, #4A3320 50%, #9E744A 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1'
        }}
      >
        ARS
      </span>
    </div>
  );
}
