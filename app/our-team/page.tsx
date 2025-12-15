"use client";

import Container from "@/components/ui/container";
import React from "react";

const OurTeamPage = () => {
  return (
    <Container className="min-h-page-height mt-(--header-height) center-col gap-8">
      {/* Title Section */}
      <header className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-400">
          Our Team
        </h1>
        <p className="text-muted max-w-2xl mx-auto">
          Our team is composed of experienced professionals in crypto, AI,
          trading, and financial technology. With many years of combined
          experience, we have successfully contributed to multiple blockchain
          projects, AI trading systems, and fintech solutions.
        </p>
      </header>

      {/* Highlights Section */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-secondary-600/40 p-6 transition hover:bg-secondary-500/60 hover:shadow-lg">
          <h3 className="text-lg font-semibold text-primary-300 mb-2">
            Crypto & Blockchain
          </h3>
          <p className="text-foreground/80 text-sm leading-relaxed">
            Multiple successful projects launched, smart contract development,
            and secure tokenomics design.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-secondary-600/40 p-6 transition hover:bg-secondary-500/60 hover:shadow-lg">
          <h3 className="text-lg font-semibold text-primary-300 mb-2">
            AI & Trading
          </h3>
          <p className="text-foreground/80 text-sm leading-relaxed">
            Years of experience developing AI-powered trading bots, predictive
            analytics, and portfolio optimization tools.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-secondary-600/40 p-6 transition hover:bg-secondary-500/60 hover:shadow-lg">
          <h3 className="text-lg font-semibold text-primary-300 mb-2">
            Global Banking
          </h3>
          <p className="text-foreground/80 text-sm leading-relaxed">
            Deep knowledge of international banking systems, SWIFT integration,
            and financial compliance.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-secondary-600/40 p-6 transition hover:bg-secondary-500/60 hover:shadow-lg">
          <h3 className="text-lg font-semibold text-primary-300 mb-2">
            Fintech Innovation
          </h3>
          <p className="text-foreground/80 text-sm leading-relaxed">
            Designing wallets, payment solutions, and multi-asset financial
            platforms used by real users.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <p className="text-lg text-foreground/90">
          Our mission is to merge AI, crypto, and banking into one seamless
          ecosystem, empowering our community to manage, grow, and spend their
          wealth efficiently.
        </p>
        <p className="text-muted italic">
          Trust, transparency, and experience are at the heart of everything we
          do.
        </p>
      </div>
    </Container>
  );
};

export default OurTeamPage;
