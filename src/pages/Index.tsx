import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { 
  Code2, 
  Zap, 
  Database, 
  Cpu, 
  Mail, 
  MapPin,
  Phone,
  ArrowRight,
  Star,
  CheckCircle,
  Users,
  Lightbulb,
  Shield,
  Clock
} from "lucide-react";
import { useState, useEffect } from "react";
import SeoHead from "@/components/seo-head";

const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const services = [
    {
      icon: <Code2 className="w-8 h-8 text-primary" />,
      title: "Web Development",
      description: "Modern, responsive web applications built with cutting-edge technologies and best practices for optimal performance and user experience."
    },
    {
      icon: <Database className="w-8 h-8 text-accent" />,
      title: "Cloud Solutions", 
      description: "Scalable cloud infrastructure and deployment strategies that grow with your business needs and ensure maximum uptime."
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Performance Optimization",
      description: "System optimization and performance tuning to ensure your applications run smoothly under any load condition."
    }
  ];

  const features = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Expert Team",
      description: "Experienced developers with proven track records"
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-accent" />,
      title: "Innovation",
      description: "Cutting-edge solutions using latest technologies"
    },
    {
      icon: <Shield className="w-6 h-6 text-blue-500" />,
      title: "Security First",
      description: "Enterprise-grade security in every solution"
    },
    {
      icon: <Clock className="w-6 h-6 text-green-500" />,
      title: "On-Time Delivery",
      description: "Reliable project delivery within agreed timelines"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStartup Inc.",
      role: "CTO",
      content: "The team delivered an exceptional web application that exceeded our expectations. Their attention to detail and technical expertise is outstanding.",
      rating: 5
    },
    {
      name: "Michael Chen",
      company: "Digital Solutions Ltd.",
      role: "Product Manager",
      content: "Professional, reliable, and innovative. They transformed our complex requirements into a beautiful, functional platform.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      company: "Growth Ventures",
      role: "Founder",
      content: "Working with Dobble was a game-changer for our business. They delivered a scalable solution that perfectly matched our vision.",
      rating: 5
    }
  ];

  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(testimonialInterval);
  }, [testimonials.length]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SeoHead
        data={{
          title: "Dobble - Professional Software Development Services",
          description: "Expert software development team delivering innovative web applications, mobile solutions, and cloud infrastructure. React, Node.js, TypeScript specialists. Get a free consultation today!",
          url: "/",
        }}
      />
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              <span className="text-gradient-primary">Professional</span>{" "}
              <span className="text-gradient-accent">Software</span>
              <br />
              <span className="text-foreground">Development</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              We build innovative digital solutions that drive business growth. 
              From web applications to cloud infrastructure, we deliver excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="gradient-primary text-primary-foreground hover:scale-105 font-bold tracking-wide group glow-primary transition-smooth text-lg px-8 py-6"
                size="lg"
              >
                Start Your Project
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button 
                onClick={() => scrollToSection('services')}
                variant="outline" 
                className="border-primary/30 text-primary hover:bg-primary/10 hover:border-primary font-bold tracking-wide transition-smooth text-lg px-8 py-6"
                size="lg"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { number: "50+", label: "Projects Completed" },
                { number: "5+", label: "Years Experience" },
                { number: "100%", label: "Client Satisfaction" },
                { number: "24/7", label: "Support Available" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gradient-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
              Our Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Comprehensive technology solutions designed to accelerate your business growth and digital transformation
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="glass-effect hover:glow-primary transition-smooth duration-500 group cursor-pointer border-border/50">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <div className="p-4 rounded-2xl bg-secondary/20 group-hover:bg-secondary/30 transition-colors">
                      {service.icon}
                    </div>
                  </div>
                  <CardTitle className="text-center text-foreground font-semibold tracking-wide text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-accent">
              Why Choose Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              We combine technical expertise with business understanding to deliver solutions that matter
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-xl bg-secondary/20 group-hover:bg-secondary/30 transition-colors">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
                About Dobble
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                We are a professional software development team with years of experience 
                building scalable, reliable, and innovative digital solutions. Our expertise 
                spans modern web technologies, cloud infrastructure, and mobile development.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                From startups to enterprise clients, we've helped businesses transform 
                their ideas into successful digital products that drive growth and engagement.
              </p>
              <div className="space-y-4">
                {[
                  "Modern Technology Stack",
                  "Agile Development Process",
                  "Comprehensive Testing",
                  "Ongoing Support & Maintenance"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass-effect rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 gradient-mesh opacity-20" />
                <div className="relative z-10">
                  <Cpu className="w-16 h-16 text-primary mb-6 mx-auto" />
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient-primary mb-2">Professional</div>
                    <div className="text-xl text-muted-foreground mb-4">Development Team</div>
                    <p className="text-muted-foreground">
                      Delivering excellence through innovation, collaboration, and technical expertise.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-lg">
              Ready to start your project? Let's discuss how we can help bring your vision to life.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            

            {/* CTA Card */}
            <div>
              <Card className="glass-effect p-8 text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <ArrowRight className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Ready to Start?</h3>
                  <p className="text-muted-foreground">
                    Let's discuss your project requirements and create something amazing together.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <Button 
                    className="gradient-primary text-primary-foreground hover:scale-105 font-bold tracking-wide w-full glow-primary transition-smooth"
                    size="lg"
                  >
                    Schedule a Consultation
                  </Button>
                  <Button 
                    variant="outline"
                    className="border-primary/30 text-primary hover:bg-primary/10 hover:border-primary font-semibold tracking-wide w-full transition-smooth"
                    size="lg"
                  >
                    Request a Quote
                  </Button>
                </div>
                
                <div className="mt-6 text-sm text-muted-foreground">
                  Free consultation • No obligation • Quick response
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;