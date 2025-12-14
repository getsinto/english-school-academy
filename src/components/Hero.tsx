import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-10"></div>
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
            Discover Excellence at Our <span className="text-primary">Online School</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            World-class education for children (Pre-Nursery to 10th Grade) and adults (Spoken English Courses). Learn from anywhere, anytime.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/signup">
              <Button size="lg" className="shadow-[var(--shadow-elegant)]">
                Enroll Now
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="gap-2">
              <Play className="h-5 w-5" />
              Watch Video
            </Button>
          </div>
        </div>
        
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-elegant)]">
            <img 
              src={heroImage} 
              alt="Students learning online" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
