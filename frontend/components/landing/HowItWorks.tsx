import {
  BrainCircuit,
  ClipboardCheck,
  Radio,
  Siren,
  UserRoundCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Report Emergency",
    description:
      "Citizens report disasters with location and essential incident details.",
    icon: Siren,
  },
  {
    number: "02",
    title: "AI Analysis",
    description:
      "ResQNet analyzes severity, risk, priority, and required resources.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Coordinate Response",
    description:
      "Operations teams review intelligence and organize the rescue response.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Deploy Volunteers",
    description:
      "Available volunteers receive assignments and begin the rescue mission.",
    icon: UserRoundCheck,
  },
  {
    number: "05",
    title: "Track Live",
    description:
      "Citizens and response teams receive real-time mission status updates.",
    icon: Radio,
  },
];

export function HowItWorks() {
  return (
    <section className="border-b bg-muted/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Response Workflow
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            From emergency to action in one connected network
          </h2>

          <p className="mt-4 text-muted-foreground">
            ResQNet brings citizens, AI, disaster management teams, and
            volunteers together through a coordinated response workflow.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border bg-background p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>

                  <span className="text-sm font-bold text-muted-foreground/50">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-semibold">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}