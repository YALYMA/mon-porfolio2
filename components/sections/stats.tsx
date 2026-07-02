import { AnimatedCounter } from "@/components/shared/animated-counter";
import { stats } from "@/lib/data";

export function Stats() {
  return (
    <section id="stats" className="border-y border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <p className="font-mono text-3xl font-semibold text-primary sm:text-4xl">
              {stat.isText ? (
                stat.textValue
              ) : (
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              )}
            </p>
            <p className="mt-2 text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
