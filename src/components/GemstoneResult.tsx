import type { Gemstone } from "@/lib/gemstones";

interface GemstoneResultProps {
  gemstone: Gemstone;
  story: string | null;
  storyLoading: boolean;
  storyError: string | null;
}

const GemstoneResult = ({ gemstone, story, storyLoading, storyError }: GemstoneResultProps) => {
  const imageWord = gemstone.name.split(" ")[1] || gemstone.name.split(" ")[0];

  return (
    <div className="mt-8 p-6 rounded-2xl bg-muted/50 border border-primary/20 text-center animate-in fade-in duration-500">
      <h2 className="font-heading text-3xl text-gold mb-2">{gemstone.name}</h2>
      <img
        src={`https://placehold.co/150x150/${gemstone.color}/ffffff?text=${imageWord}`}
        alt={gemstone.name}
        className="mx-auto my-4 rounded-xl max-w-[150px] max-h-[150px]"
        style={{ boxShadow: "0 0 15px rgba(255,255,255,0.2)" }}
        onError={(e) => {
          (e.target as HTMLImageElement).src = "https://placehold.co/150x150/cccccc/000000?text=No+Image";
        }}
      />
      <p className="text-sm leading-relaxed text-muted-foreground text-left">{gemstone.description}</p>

      {storyLoading && (
        <p className="mt-4 italic animate-pulse-glow" style={{ color: "hsl(270 60% 80%)" }}>
          ✨ Weaving your gemstone story...
        </p>
      )}

      {storyError && (
        <div className="mt-4 p-3 rounded-lg text-sm border border-destructive bg-destructive/10 text-destructive">
          {storyError}
        </div>
      )}

      {story && (
        <div className="mt-4 pt-4 border-t border-dashed border-primary/30 text-left">
          <p className="text-sm leading-relaxed text-lavender">
            <strong>✨ Your Gemstone's Whisper:</strong>
            <br />
            <span dangerouslySetInnerHTML={{ __html: story.replace(/\n/g, "<br>") }} />
          </p>
        </div>
      )}
    </div>
  );
};

export default GemstoneResult;
