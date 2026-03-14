

## Redesign IIES — BIM & Digital Core Focus

### What changes

The website currently positions IIES as a general engineering consultancy. The redesign will reposition it around **BIM and Digital Engineering** as the core identity, with a more natural, human-crafted feel — less rigid grid, more editorial flow, varied rhythms.

### Content restructuring

**Hero**: Rewrite headline to lead with BIM & Digital — e.g. "BIM & Digital Engineering for UK Infrastructure." Subtitle emphasises digital twins, 3D coordination, information management. Soften the brutalist edges slightly — keep the monochrome + orange but with more breathing room and less uniform spacing.

**Navigation**: Update items to reflect BIM focus — "BIM Services", "Digital Solutions", "Projects", "About", "Contact"

**Services section**: Replace the 6 generic engineering services with BIM-specific offerings:
- BIM Management & Coordination
- 3D Modelling & Digital Twins
- Clash Detection & Resolution
- 4D/5D BIM (Programme & Cost)
- COBie & Information Delivery
- Common Data Environment (CDE) Setup

**Sectors section**: Keep but reframe around how BIM serves each sector — Transport, Energy, Buildings, Water. Update descriptions to reference digital delivery.

**Stats bar**: Update to BIM-relevant metrics — e.g. "500+ BIM Models Delivered", "£1.8B Projects Digitised", "Level 2 BIM Certified", "15+ Years Experience"

**Projects section**: Rename projects to reflect BIM deliverables — e.g. "HS2 BIM Coordination Package", "Hinkley Point Digital Twin", "Manchester Hub 3D Model"

**About section**: Rewrite copy to position IIES as BIM & digital specialists. Keep accreditations, add BIM Level 2 / ISO 19650.

**Footer**: Update tagline and links to match new structure. Add "ISO 19650" to accreditations.

### Design changes for human feel

- **Vary section rhythms**: Not every section same padding/layout. Mix asymmetric layouts — some sections with large left text + small right detail, others reversed.
- **Add a subtle testimonial or client logo strip** after the hero to build credibility naturally.
- **Softer transitions**: Reduce the uniform `framer-motion` patterns — not every element slides up identically. Mix fade, slight scale, and staggered reveals.
- **Typography variation**: Use different heading sizes across sections rather than uniform `text-6xl` everywhere. Some sections get smaller, tighter headings.
- **Add a "Why BIM?" or "Our Approach" section** with a more editorial, storytelling layout — two-column with a process flow (Plan → Model → Coordinate → Deliver).
- **Remove the grid overlay** background or make it much subtler — it screams "template".
- **Contact section**: More inviting copy — "Let's talk about your project" instead of "Request a Technical Brief".

### Files to modify

| File | Change |
|------|--------|
| `Header.tsx` | Update nav items, keep responsive menu |
| `HeroSection.tsx` | New BIM-focused headline, subtitle, CTAs |
| `StatsBar.tsx` | BIM-relevant stats |
| `SectorsSection.tsx` | Reframe sector descriptions for digital delivery |
| `ServicesSection.tsx` | Replace with BIM service offerings |
| `ProjectsSection.tsx` | BIM-focused project names and descriptions |
| `AboutSection.tsx` | BIM specialist narrative, ISO 19650 |
| `ContactSection.tsx` | Warmer copy |
| `Footer.tsx` | Updated links, tagline, accreditations |
| `Index.tsx` | Add new "Our Approach" section, optional client logos strip |
| `index.css` | Tone down grid overlay, refine spacing utilities |

### New components

- `ApproachSection.tsx` — editorial "Our BIM Process" with 4-step flow (Plan → Model → Coordinate → Deliver), asymmetric layout
- `ClientsBar.tsx` — simple logo-less text strip of client types ("Working with Tier-1 contractors, local authorities and developers across the UK")

