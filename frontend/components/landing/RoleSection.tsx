import {
  ArrowRight,
  HeartHandshake,
  MonitorCog,
  UserRound,
} from "lucide-react";

const roles = [
  {
    title: "Citizens",
    description:
      "Report emergencies, share incident locations, find nearby shelters, and track rescue progress in real time.",
    icon: UserRound,
    features: [
      "Report incidents",
      "Track rescue status",
      "Find nearby shelters",
    ],
  },
  {
    title: "Volunteers",
    description:
      "Receive rescue assignments, navigate to affected areas, update mission status, and coordinate with operations.",
    icon: HeartHandshake,
    features: [
      "Receive assignments",
      "Update mission status",
      "Coordinate response",
    ],
  },
  {
    title: "Operations",
    description:
      "Monitor incidents, review AI recommendations, deploy volunteers, and coordinate critical resources.",
    icon: MonitorCog,
    features: [
      "Monitor incidents",
      "Assign responders",
      "Manage resources",
    ],
  },
];

export function RoleSection() {
  return (
    <section className="border-b py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            One Connected Ecosystem
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            One network. Three critical roles.
          </h2>

          <p className="mt-4 text-muted-foreground">
            ResQNet connects everyone involved in disaster response through a
            shared intelligent coordination platform.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <div
                key={role.title}
                className="group rounded-2xl border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>

                <h3 className="text-xl font-semibold">
                  {role.title}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {role.description}
                </p>

                <div className="mt-6 space-y-3">
                  {role.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm"
                    >
                      <ArrowRight className="size-4 text-primary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}