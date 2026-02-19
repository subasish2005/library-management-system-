import { BookOpen } from "lucide-react";

const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-primary/5 via-base-200 to-secondary/5 p-12 relative overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-md text-center relative z-10">
        {/* Animated book grid */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-2xl flex items-center justify-center transition-all duration-700
                ${i % 3 === 0 ? "bg-primary/8" : i % 3 === 1 ? "bg-secondary/8" : "bg-accent/8"}
                ${i % 2 === 0 ? "animate-float" : ""}
              `}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {i === 4 && (
                <BookOpen className="w-8 h-8 text-primary/30" />
              )}
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold mb-3 tracking-tight">{title}</h2>
        <p className="text-base-content/50 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
};

export default AuthImagePattern;
