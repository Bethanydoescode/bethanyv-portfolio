import { SocialLinks } from "./SocialLinks";

export const Footer = () => (
  <footer className="border-t border-line">
    <div className="shell flex items-center justify-between py-6 text-sm text-muted">
      <p>Bethany Mills, Las Vegas</p>
      <SocialLinks />
    </div>
  </footer>
);
