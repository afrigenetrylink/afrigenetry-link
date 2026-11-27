"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  {
    label: "About",
    links: [
      ["Who We Are", "/about#about"],
      ["Why We Exist", "/#why"],
      ["Our Mission", "/#mission"],
      ["Our Five Pillars", "/#pillars"],
      ["Our Impact", "/#impact"],
      ["Leadership & Team", "/about#leadership"],
      ["Governance & Accountability", "/governance"],
    ],
  },
  {
    label: "Our Work",
    links: [
      ["Featured Experiences", "/#work"],
      ["Deeper Than DNA", "/#deeper-than-dna"],
      ["AGL Campus Discovery", "/campus-identity-reconnection-tour"],
      ["AGL Campus Circles", "/#campus-circles"],
      ["GenAfrica Initiative", "/genafrica-initiative"],
      ["DNA, Identity & Ancestry", "/dna-identity-ancestry"],
      ["Genetic Health Insight Initiative", "/genetic-health-insight"],
      ["AGL Fellowship Academy", "/afrigenetry-fellowship"],
      ["Rooted30 Campaign", "/rooted30"],
      ["TripleH Platform", "/tripleh"],
      ["DNA on Wheels", "/dna-on-wheels"],
      ["Diaspora Reconnection", "/diaspora-reconnection"],
      ["Reconnect Families", "/reconnect-families"],
      ["50 Days DNA Health & Wellness", "/50-days-dna-health-wellness"],
      ["Project 12 Million", "/project-12-million"],
      ["Genomic Lab & Wellness Hub", "/genomic-hub"],
    ],
  },
  {
    label: "Stories & Insights",
    links: [
      ["Stories & Insights Hub", "/stories-insights"],
      ["Stories & Community Reflections", "/stories"],
      ["Voices That Matter", "/voices-that-matter"],
      ["News & Press", "/news-press"],
      ["Research & Publications", "/research-publications"],
    ],
  },
  {
    label: "Resources",
    links: [
      ["Resource Library", "/resource-library"],
      ["Learning Resources", "/resources"],
      ["Frequently Asked Questions", "/faqs"],
      ["DNA Data Ethics", "/dna-data-ethics"],
    ],
  },
  {
    label: "Events",
    links: [
      ["Events Overview", "/events"],
      ["Webinars & Workshops", "/webinars-workshops"],
    ],
  },
  {
    label: "Get Involved",
    links: [
      ["Ways to Get Involved", "/get-involved"],
      ["Volunteer", "/volunteer-application"],
      ["Partner With Us", "/partner-with-us"],
      ["Contact Us", "/contact"],
    ],
  },
] as const;

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  function closeMenu() {
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  function handleHomeClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey
    ) return;

    closeMenu();

    if (pathname !== "/") {
      event.preventDefault();
      window.location.assign("/");
      return;
    }

    event.preventDefault();
    window.history.replaceState(null, "", "/");
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    window.requestAnimationFrame(() => {
      root.style.scrollBehavior = previousScrollBehavior;
    });
  }

  function handleNavigationClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    closeMenu();
    if (!href.startsWith("/") || href.includes("#")) return;

    const destinationPath = href.split("?")[0];
    if (destinationPath === pathname) {
      event.preventDefault();
      window.history.replaceState(null, "", href);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }

  function toggleDropdown(label: string) {
    setOpenDropdown((current) => current === label ? null : label);
  }

  return (
    <header className="site-header site-header-2027">
      <div className="header-inner">
        <Link href="/" className="brand brand-2027" aria-label="AfriGenetry Link home" onClick={handleHomeClick}>
          <Image
            src="/images/agl-logo.jpeg"
            alt="AfriGenetry Link"
            width={220}
            height={80}
            priority
            className="brand-logo"
            sizes="(max-width: 480px) 132px, (max-width: 768px) 150px, 185px"
          />
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMobileOpen((current) => !current);
            setOpenDropdown(null);
          }}
        >
          {mobileOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation ${mobileOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link href="/" className="nav-trigger" onClick={handleHomeClick}>Home</Link>
          {navigation.map((item) => {
            const isOpen = openDropdown === item.label;
            const dropdownId = `dropdown-${item.label.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <div className="nav-dropdown" key={item.label}>
                <button
                  type="button"
                  className="nav-trigger"
                  aria-expanded={isOpen}
                  aria-controls={dropdownId}
                  onClick={() => toggleDropdown(item.label)}
                >
                  {item.label}
                  <ChevronDown size={13} aria-hidden="true" className={isOpen ? "chevron-open" : ""} />
                </button>
                <div id={dropdownId} className={`dropdown-panel ${isOpen ? "dropdown-visible" : ""}`} aria-hidden={!isOpen} inert={!isOpen}>
                  {item.links.map(([label, href]) => (
                    <Link
                      href={href}
                      key={label}
                      onClick={(event) => handleNavigationClick(event, href)}
                      scroll={href.includes("#")}
                    >
                      {label}<ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <Link href="/donate" className="donate-button" onClick={closeMenu}>
            Donate <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
