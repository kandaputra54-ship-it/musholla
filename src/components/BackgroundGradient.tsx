export const BackgroundGradient = () => (
  <div
    className="absolute inset-0 z-0 overflow-hidden bg-[#1a204d]"
    style={{
      backgroundImage: `
        radial-gradient(circle at -5% -5%, rgba(44, 54, 139, 0.85) 0%, transparent 70%),
        radial-gradient(circle at 105% 105%, rgba(1, 165, 77, 0.75) 0%, transparent 70%),
        radial-gradient(circle at 50% 50%, rgba(16, 129, 111, 0.65) 0%, transparent 60%)
      `,
    }}
  />
);