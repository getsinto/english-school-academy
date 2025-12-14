import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, MessageCircle } from "lucide-react";

export const Courses = () => {
  const schoolCourses = [
    { grade: "Pre-Nursery", description: "Early learning foundations", age: "3-4 years" },
    { grade: "Nursery - KG", description: "Building basic skills", age: "4-6 years" },
    { grade: "1st - 5th Grade", description: "Primary education", age: "6-11 years" },
    { grade: "6th - 10th Grade", description: "Secondary education", age: "11-16 years" }
  ];

  const spokenEnglish = [
    { level: "Beginner", description: "Start your English journey", duration: "3 months" },
    { level: "Intermediate", description: "Build confidence in speaking", duration: "4 months" },
    { level: "Advanced", description: "Master fluent communication", duration: "6 months" }
  ];

  return (
    <section id="courses" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Courses</h2>
          <p className="text-xl text-muted-foreground">
            Choose from our comprehensive range of school courses or enhance your English speaking skills
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="h-8 w-8 text-primary" />
              <h3 className="text-3xl font-bold">School Courses</h3>
            </div>
            <div className="space-y-4">
              {schoolCourses.map((course, index) => (
                <Card key={index} className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{course.grade}</CardTitle>
                        <CardDescription>{course.description}</CardDescription>
                      </div>
                      <Badge variant="secondary">{course.age}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="h-8 w-8 text-secondary" />
              <h3 className="text-3xl font-bold">Spoken English</h3>
            </div>
            <div className="space-y-4">
              {spokenEnglish.map((course, index) => (
                <Card key={index} className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{course.level}</CardTitle>
                        <CardDescription>{course.description}</CardDescription>
                      </div>
                      <Badge variant="outline">{course.duration}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" variant="secondary">Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
