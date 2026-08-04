import {
  BrainCircuit,
  Clock3,
  Radio,
  Route,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

const capabilities = [
  {
    title: "AI-Powered Intelligence",
    description:
      "ResQNet uses AI to transform incident reports into actionable disaster-response intelligence.",
    icon: BrainCircuit,
    items: [
      {
        icon: ShieldAlert,
        title: "Severity & Risk Assessment",
        description: "Identify critical incidents and response priority.",
      },
      {
        icon: Sparkles,
        title: "Smart Recommendations",
        description: "Recommend actions and resources for response teams.",
      },
    ],
  },
  {
    title: "Real-Time Coordination",
    description:
      "Keep citizens, volunteers, and operations teams synchronized throughout every rescue mission.",
    icon: Radio,
    items: [
      {
        icon: Clock3,
        title: "Live Status Updates",
        description: "Track assignments and incident progress as they change.",
      },
      {
        icon: Route,
        title: "Connected Response",
        description: "Coordinate responders and operations through one network.",
      },
    ],
  },
];

export function CapabilitiesSection() {
  return (
    <section className="border-b bg-muted/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Intelligent Response
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Intelligence when it matters. Coordination when it counts.
          </h2>

          <p className="mt-4 text-muted-foreground">
            AI-assisted analysis and real-time communication help response
            teams move from information to action faster.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {capabilities.map((capability) => {
            const MainIcon = capability.icon;

            return (
              <div
                key={capability.title}
                className="rounded-3xl border bg-background p-7 sm:p-8"
              >
                <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MainIcon className="size-6" />
                </div>

                <h3 className="text-2xl font-semibold">
                  {capability.title}
                </h3>

                <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
                  {capability.description}
                </p>

                <div className="mt-8 space-y-4">
                  {capability.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex gap-4 rounded-2xl border bg-card p-5"
                      >
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="size-5" />
                        </div>

                        <div>
                          <h4 className="font-semibold">{item.title}</h4>

                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}