export const Navigation = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-20 h-24 w-full">
      <div className="relative h-full w-full">
        {/* Glass morphism background */}
        <div className="absolute inset-0 backdrop-blur-md border-b border-white/10">
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--shader-pink))]/10 via-[hsl(var(--shader-purple))]/10 to-[hsl(var(--shader-blue))]/10" />
        </div>
        
        {/* Navigation Content */}
        <nav className="relative z-10 flex h-full items-center justify-between px-8 max-w-7xl mx-auto">
          <div className="flex items-center space-x-8">
            <a
              href="#home"
              className="text-foreground/90 hover:text-foreground transition-all duration-300 font-medium text-lg hover:scale-105"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-foreground/90 hover:text-foreground transition-all duration-300 font-medium text-lg hover:scale-105"
            >
              About
            </a>
            <a
              href="#services"
              className="text-foreground/90 hover:text-foreground transition-all duration-300 font-medium text-lg hover:scale-105"
            >
              Services
            </a>
          </div>
          
          <div className="flex items-center space-x-6">
            <a
              href="mailto:leverage&perspective@.cloud.com"
              className="text-foreground/90 hover:text-foreground transition-all duration-300 font-medium text-sm hover:scale-105"
            >
              leverage&perspective@.cloud.com
            </a>
            <a
              href="#contact"
              className="text-foreground/90 hover:text-foreground transition-all duration-300 font-medium text-lg hover:scale-105"
            >
              Contact
            </a>
            <a
              href="#contact"
              className="bg-white/15 hover:bg-white/25 backdrop-blur-lg px-6 py-2.5 rounded-full text-foreground font-medium transition-all duration-300 border border-white/30 hover:border-white/40 hover:scale-105 shadow-lg"
            >
              Get Started
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};
