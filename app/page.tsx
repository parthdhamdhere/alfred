import Image from "next/image";
import type { Metadata } from "next";
import { RetentionChart } from "./retention-chart";
import { StampDemo } from "./stamp-demo";
import "./landing.css";

export const metadata: Metadata = {
  title: "Alfred — Loyalty platform for local businesses",
  description: "Turn first-time customers into regulars with a branded rewards program your team can run at checkout.",
};

const services = [
  {
    title: "Branded digital stamp cards",
    text: "Put your business’s name, colours, and rewards on a digital card. Customers scan a QR code to join and check their progress on their phone.",
    symbol: "✳",
  },
  {
    title: "QR checkout and rewards",
    text: "Your team scans the customer’s card, records the qualifying bill, and redeems rewards at the counter. You choose the minimum spend and how many stamps unlock a reward.",
    symbol: "↗",
  },
  {
    title: "Owner dashboard",
    text: "Manage your offer, staff access, and customer QR. Review receipt activity, see which rewards are still unclaimed, and track corrections.",
    symbol: "▤",
  },
];

const rewardPrograms = [
  {
    brand: "California Burrito",
    program: "Burrito Club · India",
    example: "In-store spending earns points toward a free meal coupon. Members redeem the coupon at an outlet, giving them a reason to return in person.",
    url: "https://www.californiaburrito.in/letschat/",
  },
  {
    brand: "McDonald’s",
    program: "MyMcDonald’s Rewards · US",
    example: "Customers scan or share a code to earn points and redeem them for menu favourites. Earning fits into the order customers were already placing.",
    url: "https://www.mcdonalds.com/us/en-us/mymcdonalds.html",
  },
  {
    brand: "Burger King",
    program: "Royal Perks · US",
    example: "Members earn Crowns on purchases and exchange them for food. Digital coupons and challenges give members more reasons to check back.",
    url: "https://campaign.bk.com/royal-perks",
  },
  {
    brand: "Starbucks",
    program: "Starbucks Rewards · US",
    example: "Members earn Stars on eligible purchases and redeem them for food, drinks, and other rewards. Multiple redemption options let customers choose what to save for.",
    url: "https://www.starbucks.com/rewards",
  },
];

export default function Home() {
  return (
    <div className="alfred" id="top">
      <nav className="alf-nav alf-wrap" aria-label="Main navigation">
        <a className="alf-wordmark" href="#top"><span aria-hidden="true">✳</span> Alfred</a>
        <div className="alf-nav-links">
          <a href="#retention">Customer retention</a>
          <a className="alf-nav-contact" href="#contact">Contact us <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
      <div className="alf-hero">
        <div className="alf-hero-art" aria-hidden="true">
          <Image src="/alfred/butler-hero.jpg" alt="" fill preload unoptimized />
        </div>
        <div className="alf-wrap">
          <div className="alf-hero-copy">
            <p className="alf-kicker"><span aria-hidden="true" /> Loyalty platform for local businesses</p>
            <h1>Turn first-time customers into <em>regulars.</em></h1>
            <p className="alf-intro">Give customers a simple way to earn rewards, and give your team a clear way to track progress and redeem them.</p>
            <div className="alf-hero-actions">
              <a className="alf-button" href="#contact">Contact us <span aria-hidden="true">↗</span></a>
              <a className="alf-demo-link" href="#stamp-demo">Try the stamp card <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </div>
      <div className="alf-visual alf-wrap">
        <StampDemo />
      </div>
      <section className="alf-steps alf-wrap" id="services" aria-labelledby="alf-services-title">
        <h2 id="alf-services-title">What Alfred provides</h2>
        <ul>
          {services.map((service) => (
            <li key={service.title}>
              <span className="alf-step-icon" aria-hidden="true">{service.symbol}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="alf-cases alf-wrap" id="retention" aria-labelledby="alf-retention-title">
        <h2 id="alf-retention-title">How many customers come back?</h2>
        <RetentionChart />
      </section>
      <section className="alf-steps alf-wrap" aria-labelledby="alf-benefits-title">
        <h2 id="alf-benefits-title">What loyalty can do for your business</h2>
        <ul>
          <li><h3>Give the next visit a purpose</h3><p>When customers can see they’re one stamp away, they have a concrete reason to book their next appointment or choose your shop again.</p></li>
          <li><h3>Choose a reward that fits your margins</h3><p>Set a minimum bill, the number of qualifying purchases, and the reward. A bakery could offer a pastry after five qualifying orders. A groomer could offer an add-on after repeat appointments.</p></li>
          <li><h3>See what customers actually use</h3><p>Review qualifying receipts and track earned and redeemed rewards. Use that activity to judge whether customers reach the reward and come back to claim it.</p></li>
        </ul>
      </section>
      <section className="alf-cases alf-brand-examples alf-wrap" aria-labelledby="alf-brands-title">
        <h2 id="alf-brands-title">How familiar brands use rewards</h2>
        <p>Each program ties an everyday purchase to progress toward a future reward.</p>
        <ul>
          {rewardPrograms.map(({ brand, program, example, url }) => (
            <li key={brand}>
              <h3>{brand}</h3>
              <p className="alf-program-name">{program}</p>
              <p>{example}</p>
              <a href={url}>View {brand}’s program <span aria-hidden="true">↗</span></a>
            </li>
          ))}
        </ul>
      </section>
      <section className="alf-contact alf-wrap" id="contact" aria-labelledby="alf-contact-title">
        <h2 id="alf-contact-title">Contact us</h2>
        <p>Interested in Alfred for your business? Contact details are coming soon.</p>
      </section>
      <footer className="alf-footer alf-wrap">
        <a className="alf-wordmark" href="#top"><span aria-hidden="true">✳</span> Alfred</a>
        <a href="#services">Services</a>
      </footer>
    </div>
  );
}
