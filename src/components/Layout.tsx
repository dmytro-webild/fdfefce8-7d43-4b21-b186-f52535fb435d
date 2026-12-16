import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Orbit Studio"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "About",
              href: "#stars"
            },
            {
              name: "Our Work",
              href: "#model"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Book a Demo",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Orbit Studio"
          note="Web design and development agency in Dallas, Texas, building high-performance digital experiences that elevate modern brands."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Our Work",
                  href: "#model"
                },
                {
                  text: "About Us",
                  href: "#stars"
                },
                {
                  text: "Book a Demo",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Web Design",
                  href: "#stars"
                },
                {
                  text: "Web Development",
                  href: "#stars"
                },
                {
                  text: "Site Support",
                  href: "#stars"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "create@studioorbit.net",
                  href: "mailto:create@studioorbit.net"
                },
                {
                  text: "LinkedIn",
                  href: "https://linkedin.com"
                },
                {
                  text: "Twitter",
                  href: "https://twitter.com"
                },
                {
                  text: "Instagram",
                  href: "https://instagram.com"
                }
              ]
            }
          ]}
          copyright="© 2026 Orbit Studio. All rights reserved."
        />
      </footer>
    </div>
  );
}
