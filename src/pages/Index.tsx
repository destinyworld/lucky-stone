import { useState } from "react";
import { findGemstone, parseBirthdate, validateBirthdate, formatBirthdateInput, type Gemstone } from "@/lib/gemstones";
import GemstoneResult from "@/components/GemstoneResult";

const Index = () => {
  const [name, setName] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Gemstone | null>(null);
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!name.trim() || !birthdate.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    const validationError = validateBirthdate(birthdate);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    const parsed = parseBirthdate(birthdate)!;

    await new Promise((r) => setTimeout(r, 1200));

    const gem = findGemstone(name.trim(), parsed.day, parsed.month);
    setSubmittedName(name.trim());
    setResult(gem);
    setLoading(false);
  };

  const handleBirthdateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBirthdate(formatBirthdateInput(e.target.value));
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[20px] bg-card/85 backdrop-blur-xl p-8 md:p-10 shadow-card border border-primary/30 text-center">
        <h1 className="font-heading text-4xl md:text-5xl text-gold mb-3" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>
          Lucky Gemstone
        </h1>
        <p className="text-muted-foreground text-base mb-8">
          Discover the stone that resonates with your destiny.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-left">
            <label htmlFor="name" className="block mb-1.5 font-semibold text-foreground text-sm">
              Name / Title:
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name or a title"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-muted/70 text-foreground placeholder:text-muted-foreground text-sm transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_15px_hsla(48,100%,50%,0.5)]"
              style={{ boxShadow: "inset 0 2px 4px rgba(0,0,0,0.3)" }}
            />
          </div>

          <div className="text-left">
            <label htmlFor="birthdate" className="block mb-1.5 font-semibold text-foreground text-sm">
              Birthdate (DD/MM/YYYY):
            </label>
            <input
              id="birthdate"
              type="text"
              value={birthdate}
              onChange={handleBirthdateChange}
              placeholder="DD/MM/YYYY"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-muted/70 text-foreground placeholder:text-muted-foreground text-sm transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_15px_hsla(48,100%,50%,0.5)]"
              style={{ boxShadow: "inset 0 2px 4px rgba(0,0,0,0.3)" }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl gradient-gold text-accent-foreground font-bold text-base uppercase tracking-wider shadow-gold transition-all hover:shadow-gold-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70"
          >
            {loading ? "Revealing..." : "Reveal My Gem"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 rounded-lg text-sm border border-destructive bg-destructive/10 text-destructive">
            {error}
          </div>
        )}

        {loading && !result && (
          <div className="mt-8 p-6 rounded-2xl bg-muted/50 border border-primary/20">
            <p className="italic text-gold animate-pulse-glow">Finding your cosmic match...</p>
          </div>
        )}

        {result && <GemstoneResult gemstone={result} name={submittedName} />}
      </div>
    </div>
  );
};

export default Index;
