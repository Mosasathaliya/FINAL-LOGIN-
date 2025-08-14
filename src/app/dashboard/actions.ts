import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User } from "lucide-react";

export default async function Dashboard() {

  const handleLogout = async () => {
    "use server";
    redirect("/auth");
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl rounded-lg border bg-card p-8 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
          <form action={handleLogout}>
            <Button variant="outline">Logout</Button>
          </form>
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold">Welcome!</h2>
          <p className="text-muted-foreground">This is your dashboard.</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>Feature 1</CardTitle>
                    <CardDescription>Description for feature 1.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="w-full">
                        <User className="mr-2 h-4 w-4" />
                        Get Started
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Feature 2</CardTitle>
                    <CardDescription>Description for feature 2.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button className="w-full">
                        <User className="mr-2 h-4 w-4" />
                        Learn More
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Feature 3</CardTitle>
                    <CardDescription>Description for feature 3.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button className="w-full">
                        <User className="mr-2 h-4 w-4" />
                        Explore
                    </Button>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}