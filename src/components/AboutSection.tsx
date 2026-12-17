import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Download,
  FileText,
  GraduationCap,
  Code2,
  Layers,
  FlaskConical,
  CheckCircle2,
} from "lucide-react";
import computerImg from "@/assets/img/computerImg.png";

const RESUME_PATH =
  "/Rodrigo_De_Fraga_Nunes_Professional_Master_CV_V7.pdf";

const RESUME_FILENAME =
  "Rodrigo_De_Fraga_Nunes_Professional_Master_CV_V7.pdf";

const highlights = [
  {
    icon: Code2,
    value: "Checkmate",
    description: "3 verification automation workflows",
  },
  {
    icon: GraduationCap,
    value: "Level 5 & 6",
    description: "Web and software development qualifications",
  },
  {
    icon: Layers,
    value: "2 SaaS Platforms",
    description: "Independent full-stack development",
  },
  {
    icon: FlaskConical,
    value: "124 Test Cases",
    description: "Defined Vitest cases in CaterCalcPro V2",
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="about-heading"
          className="text-3xl font-bold text-center mb-12"
        >
          About Me
        </h2>

        <div className="md:flex items-start gap-12">
          {/* Developer illustration */}
          <div className="md:w-1/3 mb-8 md:mb-0 flex justify-center">
            <Card className="w-64 h-64 overflow-hidden shadow-lg">
              <img
                src={computerImg}
                alt="Software development workstation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </Card>
          </div>

          {/* Professional introduction */}
          <div className="md:w-2/3 min-w-0">
            <h3 className="text-2xl font-semibold mb-2">
              Who I Am
            </h3>

            <p className="text-primary font-medium mb-4">
              Software Developer | Full-Stack, Automation &amp; QA
            </p>

            {/* Employment availability */}
            <div className="flex items-center gap-2 mb-6 text-sm font-medium">
              <span
                className="h-2.5 w-2.5 rounded-full bg-green-500 shrink-0"
                aria-hidden="true"
              />
              Open to Work · Available Immediately
            </div>

            {/* Professional profile */}
            <p className="text-muted-foreground leading-relaxed mb-5">
              Hi, I'm Rodrigo — a software developer specialising in
              full-stack development, automation and software quality,
              with hands-on engineering experience at Checkmate and
              independent SaaS product development. I translate complex
              business requirements into practical, reliable and tested
              software solutions.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-5">
              I hold a Level 5 qualification in Web Design and
              Development and a Level 6 qualification in Software
              Development. During my Mission Ready HQ software
              engineering placement at Checkmate, I contributed to
              three verification automation workflows across New Zealand
              and Australia using Python, AWS Lambda and PHP, alongside
              multi-service testing, issue documentation and
              collaborative Agile delivery.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-5">
              As an independent software developer, I build
              business-focused SaaS applications, including
              CaterCalcPro, a comprehensive catering management
              platform, and TideDesk, a multi-tenant surf-school
              management platform. My technical experience spans
              full-stack development, REST APIs, relational databases,
              payment integrations, automated testing and CI/CD.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              I work with C#/.NET, Python, TypeScript, React, Next.js,
              Node.js, PHP and PostgreSQL, supported by Docker,
              GitHub Actions and cloud-based development tools.
              My commercial and operational background strengthens
              my understanding of business requirements, process
              optimisation and customer needs. I value maintainable
              code, engineering accountability, collaborative
              development and responsible AI-assisted software
              engineering.
            </p>

            {/* Professional highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map(
                ({ icon: Icon, value, description }) => (
                  <Card
                    key={value}
                    className="p-4 bg-background/60 border-border"
                  >
                    <Icon
                      className="h-5 w-5 text-primary mb-2"
                      aria-hidden="true"
                    />

                    <p className="font-semibold text-foreground">
                      {value}
                    </p>

                    <p className="text-sm text-muted-foreground mt-1">
                      {description}
                    </p>
                  </Card>
                )
              )}
            </div>

            {/* Contact and employment information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
              {/* Email */}
              <div className="flex items-start gap-2 min-w-0">
                <Mail
                  className="text-primary h-4 w-4 mt-1 shrink-0"
                  aria-hidden="true"
                />

                <span className="text-muted-foreground break-all">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:rdefraganunes@gmail.com"
                    className="hover:text-primary transition-colors"
                  >
                    rdefraganunes@gmail.com
                  </a>
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-2">
                <Phone
                  className="text-primary h-4 w-4 mt-1 shrink-0"
                  aria-hidden="true"
                />

                <span className="text-muted-foreground">
                  <strong>Phone:</strong>{" "}
                  <a
                    href="tel:+64212253555"
                    className="hover:text-primary transition-colors"
                  >
                    +64 21 225 3555
                  </a>
                </span>
              </div>

              {/* Location */}
              <div className="flex items-start gap-2">
                <MapPin
                  className="text-primary h-4 w-4 mt-1 shrink-0"
                  aria-hidden="true"
                />

                <span className="text-muted-foreground">
                  <strong>Location:</strong> Mount Maunganui,
                  Bay of Plenty, New Zealand
                </span>
              </div>

              {/* New Zealand work rights */}
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="text-primary h-4 w-4 mt-1 shrink-0"
                  aria-hidden="true"
                />

                <span className="text-muted-foreground">
                  <strong>Work Rights:</strong> New Zealand
                  Permanent Resident
                </span>
              </div>
            </div>

            {/* Employment preferences */}
            <p className="text-sm text-muted-foreground mb-6">
              Available for on-site and hybrid opportunities in the
              Bay of Plenty, remote roles across New Zealand, and
              occasional travel to Auckland.
            </p>

            {/* Professional links */}
            <div className="flex flex-wrap gap-3">
              {/* GitHub */}
              <Button
                asChild
                variant="default"
                className="shadow-lg"
              >
                <a
                  href="https://github.com/RodrigoNunes2004"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github
                    className="mr-2 h-4 w-4"
                    aria-hidden="true"
                  />
                  GitHub
                </a>
              </Button>

              {/* LinkedIn */}
              <Button
                asChild
                variant="secondary"
                className="shadow-lg"
              >
                <a
                  href="https://www.linkedin.com/in/rodrigo-fraga-nunes-82418675/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin
                    className="mr-2 h-4 w-4"
                    aria-hidden="true"
                  />
                  LinkedIn
                </a>
              </Button>

              {/* View professional CV */}
              <Button
                asChild
                variant="outline"
                className="shadow-lg"
              >
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText
                    className="mr-2 h-4 w-4"
                    aria-hidden="true"
                  />
                  View CV
                </a>
              </Button>

              {/* Download professional CV */}
              <Button
                asChild
                variant="outline"
                className="shadow-lg"
              >
                <a
                  href={RESUME_PATH}
                  download={RESUME_FILENAME}
                >
                  <Download
                    className="mr-2 h-4 w-4"
                    aria-hidden="true"
                  />
                  Download CV
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;