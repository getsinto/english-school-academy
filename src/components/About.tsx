import { BookOpen, Users, Award, Globe } from "lucide-react";

export const About = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Quality Education",
      description: "Comprehensive curriculum from Pre-Nursery to 10th Grade"
    },
    {
      icon: Users,
      title: "Expert Teachers",
      description: "Qualified and experienced educators dedicated to your success"
    },
    {
      icon: Award,
      title: "Certified Courses",
      description: "Receive recognized certificates upon course completion"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Learn from anywhere in the world at your own pace"
    }
  ];

  return (
    <section id="about" className="py-24 bg-[image:var(--gradient-section)]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4">About St Haroon School</h2>
          <p className="text-xl text-muted-foreground">
            We are committed to providing world-class online education that empowers students to achieve their full potential.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card p-6 rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
            >
              <feature.icon className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
