import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Youtube,
  Instagram,
  Twitter,
  Linkedin,
  MessageCircle,
  Globe,
  Heart,
  ArrowRight,
} from 'lucide-react';
import { ORG_INFO } from '../data/pcdsData';
import { CmsService } from '../lib/cmsDataService';

const renderSocialIcon = (platform: string) => {
  switch (platform.toLowerCase()) {
    case 'facebook':
      return <Facebook className="w-4 h-4" />;
    case 'youtube':
      return <Youtube className="w-4 h-4" />;
    case 'instagram':
      return <Instagram className="w-4 h-4" />;
    case 'twitter':
    case 'x':
      return <Twitter className="w-4 h-4" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4" />;
    default:
      return <Globe className="w-4 h-4" />;
  }
};

export const Footer: React.FC<{ onOpenDonate: () => void }> = ({ onOpenDonate }) => {
  const [settings, setSettings] = useState(ORG_INFO);

  useEffect(() => {
    let active = true;
    const load = () => {
      CmsService.getSettings()
        .then((data) => {
          if (!active || !data) return;
          setSettings({
            ...ORG_INFO,
            ...data,
            socialLinks:
              Array.isArray(data.socialLinks) && data.socialLinks.length > 0
                ? data.socialLinks
                : ORG_INFO.socialLinks,
          });
        })
        .catch(() => {});
    };

    load();
    const handleUpdated = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) {
        setSettings({
          ...ORG_INFO,
          ...detail,
          socialLinks:
            Array.isArray(detail.socialLinks) && detail.socialLinks.length > 0
              ? detail.socialLinks
              : ORG_INFO.socialLinks,
        });
      } else {
        load();
      }
    };
    window.addEventListener('pcds-settings-updated', handleUpdated);
    window.addEventListener('storage', load);
    return () => {
      active = false;
      window.removeEventListener('pcds-settings-updated', handleUpdated);
      window.removeEventListener('storage', load);
    };
  }, []);

  const socialLinks = settings.socialLinks || ORG_INFO.socialLinks;

  return (
  <footer className="relative bg-gradient-to-b from-[#082F70] to-[#051F4E] text-white overflow-hidden">
    {/* Curved Green & Blue Top Wave matching image copy 32.png */}
    <div className="w-full h-3 bg-gradient-to-r from-[#078B3B] via-[#36A852] to-[#0753A6]" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      {/* Brand */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <img
            src="/assets/logo/pcds-logo.png"
            alt="PCDS Official Logo"
            className="w-20 h-20 rounded-full bg-white object-contain p-1 shadow-lg ring-2 ring-[#36A852]/40 shrink-0"
          />
          <div>
            <div className="font-bold text-base leading-snug">
              PRAJWALA COMMUNITY DEVELOPMENT SOCIETY
            </div>
            <div className="text-xs text-[#36A852] font-semibold tracking-wider uppercase">
              GUNTUR • REGD. 240/2019
            </div>
          </div>
        </div>
        <p className="text-sm text-white/80 leading-relaxed">
          {ORG_INFO.tagline}. Established on {ORG_INFO.establishedDate} to empower vulnerable and marginalized communities across Guntur, Andhra Pradesh.
        </p>
        <button
          onClick={onOpenDonate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent border-2 border-[#36A852] hover:bg-[#078B3B] text-white text-sm font-semibold shadow-md transition-all cursor-pointer"
        >
          <Heart className="w-4 h-4 text-[#FFE082] fill-[#FFE082]" />
          <span>Support Our Mission</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#36A852] mb-4">
          Quick Links
        </h3>
        <ul className="space-y-2.5 text-sm text-white/85">
          <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
          <li><Link to="/major-activities" className="hover:text-white transition-colors">Major Activities</Link></li>
          <li><Link to="/ongoing-projects" className="hover:text-white transition-colors">Ongoing Projects (Old Age Home)</Link></li>
          <li><Link to="/future-plans" className="hover:text-white transition-colors">Future Plans</Link></li>
          <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
          <li><Link to="/donate" className="hover:text-white transition-colors">Donate Now</Link></li>
          <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
        </ul>
      </div>

      {/* Organization Links */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#36A852] mb-4">
          Organization
        </h3>
        <ul className="space-y-2.5 text-sm text-white/85">
          <li><Link to="/organization/about-us" className="hover:text-white transition-colors">About Us</Link></li>
          <li><Link to="/organization/vision-mission" className="hover:text-white transition-colors">Vision, Mission &amp; Values</Link></li>
          <li><Link to="/organization/objectives" className="hover:text-white transition-colors">Objectives</Link></li>
          <li><Link to="/organization/target-beneficiaries" className="hover:text-white transition-colors">Target Beneficiaries</Link></li>
          <li><Link to="/organization/impact-achievements" className="hover:text-white transition-colors">Impact &amp; Achievements</Link></li>
          <li><Link to="/organization/awards" className="hover:text-white transition-colors">Awards &amp; Recognitions</Link></li>
          <li><Link to="/organization/legal-information" className="hover:text-white transition-colors">Legal Information (12A / 80G)</Link></li>
          <li><Link to="/organization/structure" className="hover:text-white transition-colors">Organization Structure &amp; Team</Link></li>
        </ul>
      </div>

      {/* Contact Details */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#36A852] mb-4">
          Contact Us
        </h3>
        <ul className="space-y-3 text-sm text-white/85">
          <li className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#36A852] shrink-0 mt-1" />
            <span>{ORG_INFO.address}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Phone className="w-4 h-4 text-[#36A852] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <div>
                <span className="text-white/60 text-xs mr-1">Office:</span>
                <a href="tel:08632947780" className="hover:text-white font-semibold">0863 2947780</a>
              </div>
              <div>
                <span className="text-white/60 text-xs mr-1">Helpline:</span>
                <a href="tel:+919502046096" className="hover:text-white font-semibold">{ORG_INFO.phone}</a>
              </div>
            </div>
          </li>
          <li className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#36A852] shrink-0" />
            <a href={`mailto:${ORG_INFO.email}`} className="hover:text-white">{ORG_INFO.email}</a>
          </li>
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {socialLinks.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={item.platform}
              title={item.label ? `${item.platform}: ${item.label}` : item.platform}
              className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors ${
                item.platform.toLowerCase() === 'youtube'
                  ? 'hover:bg-[#D71920]'
                  : 'hover:bg-[#078B3B]'
              }`}
            >
              {renderSocialIcon(item.platform)}
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="border-t border-white/10 bg-[#062356]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/75 text-center md:text-left">
        <span>
          © {new Date().getFullYear()} Prajwala Community Development Society (PCDS), Guntur. All Rights Reserved.
        </span>
        <span>Regd. No: 240/2019 | NGO Darpan: AP/2021/0280454 | 12A &amp; 80G Certified</span>
        <span>
          Developed By{' '}
          <a
            href="https://www.webengerssoftwaresolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#36A852] hover:text-white font-semibold underline underline-offset-2 transition-colors"
          >
            Webengers Software Solutions
          </a>
        </span>
      </div>
    </div>
  </footer>
  );
};

