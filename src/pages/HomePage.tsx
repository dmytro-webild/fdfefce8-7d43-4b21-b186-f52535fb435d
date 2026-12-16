import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Orbit Studio"
        label="Launching digital experiences"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Websites That Put Brands in Orbit"
          description="We craft high-performance digital experiences that launch Dallas brands to new heights."
          tags={[
            "Dallas Web Design",
            "Custom Development",
            "Digital Growth"
          ]}
          primaryButton={{
            text: "Book a Demo",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Dallas Web Agency"
          title="We transform brands into high-impact digital experiences."
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="High-Impact Portfolio"
          description="Explore custom websites and high-performance digital platforms built for growing Dallas brands."
          note="Tailored web design and custom code."
          hint="Hover to interact"
          touchHint="Drag to interact"
          primaryButton={{
            text: "Book a Demo",
            href: "#contact"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Start your project"
          namePlaceholder="Your name"
          emailPlaceholder="Work email"
          buttonText="Book a Demo"
          successText="Thank you! Our Dallas team will reach out within 24 hours."
          errorText="Please enter a valid work email so we can reply."
          sendingText="Sending..."
          sendErrorText="Something went wrong. Please try again."
          companyDescriptionTitle="About Orbit Studio"
          companyDescription="Orbit Studio is a Dallas-based web design and engineering studio. We specialize in custom web applications, high-performance UI/UX design, and interactive web experiences built to launch ambitious brands."
          companyHighlights={["Dallas, Texas", "Web Design & Dev", "Custom Interactive Sites"]}
        />
      </div>
    </>
  );
}
