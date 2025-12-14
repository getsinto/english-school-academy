import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Parent of 2 students",
      content: "St Haroon School has transformed my children's learning experience. The teachers are exceptional and the platform is easy to use.",
      rating: 5,
      initials: "SJ"
    },
    {
      name: "Michael Chen",
      role: "Adult Learner",
      content: "The Spoken English course helped me gain confidence in my professional communication. Highly recommended!",
      rating: 5,
      initials: "MC"
    },
    {
      name: "Priya Patel",
      role: "Parent",
      content: "Excellent curriculum and personalized attention. My daughter loves her classes and has shown remarkable progress.",
      rating: 5,
      initials: "PP"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[image:var(--gradient-section)]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Happy Parents</h2>
          <p className="text-xl text-muted-foreground">
            See what our community has to say about their learning experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
