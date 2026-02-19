import { THEMES } from "../constants";
import { useThemeStore } from "../store/useThemeStore";
import { Palette, Check, Sparkles } from "lucide-react";

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="min-h-screen bg-base-200/50">
      <div className="page-container pt-24 pb-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Settings</h1>
                <p className="text-sm text-base-content/45">
                  Personalize your experience
                </p>
              </div>
            </div>
          </div>

          {/* Theme Section */}
          <div
            className="bg-base-100/60 backdrop-blur-xl rounded-2xl border border-base-200/80 p-6 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-primary" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/45">
                Appearance
              </h2>
            </div>
            <p className="text-sm text-base-content/60 mb-6">
              Choose a theme that suits your style
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {THEMES.map((t) => (
                <button
                  key={t}
                  className={`
                    group relative flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200
                    ${
                      theme === t
                        ? "bg-primary/10 ring-2 ring-primary/30 shadow-sm"
                        : "hover:bg-base-200/60 border border-transparent hover:border-base-300/60"
                    }
                  `}
                  onClick={() => setTheme(t)}
                >
                  {theme === t && (
                    <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary rounded-full flex items-center justify-center shadow-md">
                      <Check className="w-3 h-3 text-primary-content" />
                    </div>
                  )}
                  <div
                    className="relative h-10 w-full rounded-lg overflow-hidden shadow-sm"
                    data-theme={t}
                  >
                    <div className="absolute inset-0 grid grid-cols-4 gap-0.5 p-1.5">
                      <div className="rounded-sm bg-primary"></div>
                      <div className="rounded-sm bg-secondary"></div>
                      <div className="rounded-sm bg-accent"></div>
                      <div className="rounded-sm bg-neutral"></div>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium truncate w-full text-center text-base-content/70">
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </span>
                </button>
              ))}
            </div>
          </div>

         
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
