import type { Gemstone } from "@/lib/gemstones";

interface GemstoneResultProps {
  gemstone: Gemstone;
  name: string;
}

const GemstoneResult = ({ gemstone, name }: GemstoneResultProps) => {
  return (
    <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Gemstone Card */}
      <div className="relative rounded-2xl overflow-hidden border border-primary/30 shadow-card">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={gemstone.image}
            alt={gemstone.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="font-heading text-3xl text-gold drop-shadow-lg">{gemstone.name}</h2>
            <p className="text-muted-foreground text-xs mt-1">
              Destined for <span className="text-foreground font-semibold">{name}</span>
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="p-5 bg-card/90 space-y-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{gemstone.description}</p>

          {/* Attributes */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-muted/50 p-3 border border-primary/10">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Chakra</p>
              <p className="text-sm font-semibold text-gold">{gemstone.chakra}</p>
            </div>
            <div className="rounded-xl bg-muted/50 p-3 border border-primary/10">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Element</p>
              <p className="text-sm font-semibold text-gold">{gemstone.element}</p>
            </div>
          </div>

          {/* Keywords */}
          <div className="flex flex-wrap gap-2">
            {(Array.isArray(gemstone.keywords) ? gemstone.keywords : []).map((kw) => (
              <span
                key={kw}
                className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-gold border border-primary/20"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GemstoneResult;
