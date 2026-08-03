import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <>
    <Navbar />
    <main className="min-h-screen bg-background p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-10">

        {/* Header */}
        <section className="space-y-3">
          <Badge variant="secondary">ResQNet v2.0</Badge>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            ResQNet Design System
          </h1>

          <p className="max-w-2xl text-muted-foreground">
            Shared frontend foundation for the AI-powered disaster response
            and resource coordination platform.
          </p>
        </section>

        {/* Buttons */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Actions</h2>

          <div className="flex flex-wrap gap-3">
            <Button>Report Incident</Button>

            <Button variant="secondary">
              View Incidents
            </Button>

            <Button variant="outline">
              View Resources
            </Button>

            <Button variant="destructive">
              Critical Emergency
            </Button>
          </div>
        </section>

        {/* Status */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Incident Status</h2>

          <div className="flex flex-wrap gap-3">
            <Badge>Reported</Badge>

            <Badge variant="secondary">
              AI Analyzed
            </Badge>

            <Badge variant="outline">
              Volunteer Assigned
            </Badge>

            <Badge variant="destructive">
              Critical
            </Badge>
          </div>
        </section>

        {/* Cards */}
        <section className="grid gap-5 md:grid-cols-3">

          <Card>
            <CardHeader>
              <CardTitle>Active Incidents</CardTitle>
              <CardDescription>
                Incidents currently requiring assistance
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-4xl font-bold">12</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available Volunteers</CardTitle>
              <CardDescription>
                Volunteers ready for assignment
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-4xl font-bold">28</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resolved Today</CardTitle>
              <CardDescription>
                Successfully completed rescue missions
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-4xl font-bold">7</p>
            </CardContent>
          </Card>

        </section>

      </div>
    
    </main>
    </>
  );
}