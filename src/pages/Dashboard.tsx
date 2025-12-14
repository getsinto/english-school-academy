import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { BookOpen, Users, Video, ClipboardCheck, GraduationCap, LogOut } from "lucide-react";

const Dashboard = () => {
  // TODO: Get user role from authentication
  const userRole = "student";
  const userName = "John Doe";

  const dashboardItems = [
    { title: "My Courses", icon: BookOpen, description: "View your enrolled courses", link: "#" },
    { title: "Live Classes", icon: Video, description: "Join upcoming sessions", link: "#" },
    { title: "Assignments", icon: ClipboardCheck, description: "Complete your tasks", link: "#" },
    { title: "Progress", icon: GraduationCap, description: "Track your learning", link: "#" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">St Haroon School</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {userName}</span>
            <Link to="/login">
              <Button variant="ghost" size="sm" className="gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </Link>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground capitalize">
            {userRole} Portal
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardItems.map((item, index) => (
            <a key={index} href={item.link}>
              <Card className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300 h-full">
                <CardHeader>
                  <item.icon className="h-12 w-12 text-primary mb-2" />
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
        
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">No recent activity to display.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
