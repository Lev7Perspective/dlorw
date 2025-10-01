import { ShaderAnimation } from "@/components/ui/shader-animation";
import { Navigation } from "@/components/Navigation";
import { ContactForm } from "@/components/ContactForm";

const Index = () => {
  return (
    <>
      {/* Hero Section */}
      <div id="home" className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden">
        <ShaderAnimation />
        <Navigation />
        <h1 className="absolute pointer-events-none z-10 text-center text-7xl leading-none font-semibold tracking-tighter whitespace-pre-wrap text-white drop-shadow-2xl">
          Brands Enhanced
        </h1>
      </div>

      {/* About Us Section */}
      <section id="about" className="relative w-full py-24 px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-foreground mb-8 tracking-tight">
            About Us
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              We are a solutions focused and problem solving company focused on positive outcome. 
              We have pinpointed the leading probable scenario's affecting brands and businesses 
              negatively in all industries, we came to a profound realisation and a certain business model. 
              <span className="font-semibold text-foreground"> Certainty.</span>
            </p>
            <p>
              The biggest reward is finding solutions for the biggest problems, at Brands Enhanced 
              that's what we do. With everything scaled and tailored to the clients needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative w-full py-24 px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-foreground mb-12 tracking-tight">
            Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Social media management",
              "Lead generations",
              "Campaigns",
              "CRM Management",
              "Customer service tools",
              "Rewards programe",
              "Automations",
              "Data solutions",
              "Work flow creation and integration"
            ].map((service, index) => (
              <div 
                key={index}
                className="flex items-start space-x-3 text-lg text-muted-foreground"
              >
                <span className="text-primary mt-1">•</span>
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative w-full py-24 px-8 bg-background">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl font-bold text-foreground mb-4 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            Share your details and we'll contact you to discuss how we can help enhance your brand.
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default Index;
