import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, BookOpen, Award, Target, Lightbulb, Images, Calendar, MapPin, ArrowLeft, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";
import { isPastDate, isBeforeDate } from "@/lib/eventDates";
import conferenceFlyer1 from "@/assets/events/conference-flyer-1.jpg";
import conferenceFlyer2 from "@/assets/events/conference-flyer-2.jpg";
import fdpAiEducationPage1 from "@/assets/events/fdp-ai-education-page1.jpg";
import fdpAiEducationPage2 from "@/assets/events/fdp-ai-education-page2.jpg";
import spectrumPage1 from "@/assets/events/spectrum-conference-page1.jpg";
import spectrumPage2 from "@/assets/events/spectrum-conference-page2.jpg";
import fdpAiEducationS2 from "@/assets/events/fdp-ai-education-s2.jpg";
import knowledgeNexusPage1 from "@/assets/events/knowledge-nexus-page1.jpg";
import knowledgeNexusPage2 from "@/assets/events/knowledge-nexus-page2.jpg";
import balancingLifeBrochure1 from "@/assets/events/balancing-life-brochure-1.jpeg";
import balancingLifeBrochure2 from "@/assets/events/balancing-life-brochure-2.jpeg";
import spectrumBrochure2026Page1 from "@/assets/events/spectrum-conference-brochure-2026-page1.jpg";
import spectrumBrochure2026Page2 from "@/assets/events/spectrum-conference-brochure-2026-page2.jpg";
import aiPoweredEducationSixDayWorkshop from "@/assets/events/ai-powered-education-six-day-workshop.jpg";
import transformingClassroomWorkshop from "@/assets/events/transforming-classroom-challenges-workshop.jpg";
import beyondBoundariesPage1 from "@/assets/events/beyond-boundaries-2026-brochure-1.jpg";
import beyondBoundariesPage2 from "@/assets/events/beyond-boundaries-2026-brochure-2.jpg";


const features = [
  {
    icon: Target,
    title: "Goal-Oriented",
    description: "Each workshop is designed with clear objectives and measurable outcomes.",
  },
  {
    icon: Users,
    title: "Interactive Sessions",
    description: "Engage in hands-on activities, group discussions, and real-world case studies.",
  },
  {
    icon: Award,
    title: "Certified Programs",
    description: "Receive recognized certificates upon successful completion of workshops.",
  },
  {
    icon: Lightbulb,
    title: "Expert Facilitators",
    description: "Learn from industry experts with years of practical experience.",
  },
];

const Workshops = () => {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  // Time-based content: events auto-hide once their date passes; discount auto-expires.
  const showFdpUpcoming = !isPastDate("June 20, 2026");
  const showSpectrumUpcoming = !isPastDate("June 27, 2026");
  const showKnowledgeNexus = !isPastDate("September 20, 2026");
  const showBeyondBoundaries = !isPastDate("December 19, 2026");

  const showEarlyBird = isBeforeDate("June 5, 2026");

  const toggleEvent = (id: string) => {
    setExpandedEvent(prev => prev === id ? null : id);
  };

  const openLightbox = (src: string, alt: string) => setLightbox({ src, alt });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 text-sm">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge variant="secondary" className="mb-4">
              <Users size={14} className="mr-1" />
              Workshops & Conferences
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-5 sm:mb-6 leading-tight">
              <span className="text-foreground">Transform Your </span>
              <span className="text-primary">Potential</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
              Join our expertly crafted workshops and training sessions designed to empower 
              individuals and organizations with practical skills and knowledge.
            </p>
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
              asChild
            >
              <a href="https://chat.whatsapp.com/BPo102iGqdgE3KBVR1rm05" target="_blank" rel="noopener noreferrer">
                Get in Touch
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Event - Beyond Boundaries 2026 */}
      {showBeyondBoundaries && (
        <section id="beyond-boundaries-2026" className="py-16 bg-primary/10 border-y-2 border-primary/20">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <Badge className="mb-4 bg-primary text-primary-foreground">
                <Calendar size={14} className="mr-1" />
                Upcoming Event
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-3 sm:mb-4">
                Beyond Boundaries 2026
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
                Multidisciplinary Innovations for a Sustainable and Intelligent Future
              </p>
              <p className="text-sm text-muted-foreground">
                One-Day Online National Multidisciplinary Conference · In academic collaboration with Modern College of Professional Studies
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mt-4">
                <span className="flex items-center gap-1">
                  <Calendar size={16} className="text-primary" />
                  December 19, 2026 · 11:00 AM – 5:00 PM
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={16} className="text-primary" />
                  Online
                </span>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                onClick={() => openLightbox(beyondBoundariesPage1, "Beyond Boundaries 2026 conference brochure — call for papers and important dates")}
                className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
              >
                <img
                  src={beyondBoundariesPage1}
                  alt="Beyond Boundaries 2026 brochure — call for papers, conference details, and registration"
                  className="w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                onClick={() => openLightbox(beyondBoundariesPage2, "Beyond Boundaries 2026 conference brochure — author guidelines and themes")}
                className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
              >
                <img
                  src={beyondBoundariesPage2}
                  alt="Beyond Boundaries 2026 brochure — conference themes and author guidelines"
                  className="w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            </div>

            <div className="text-center space-y-3">
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8" asChild>
                  <a href="https://forms.gle/qieAZy982d3Z63fT6" target="_blank" rel="noopener noreferrer">
                    Register / Submit Abstract
                  </a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Registration and abstract submission deadline: 10 December 2026 · Full manuscript submission deadline: 15 December 2026
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Event - Knowledge Nexus 2026 */}
      {showKnowledgeNexus && (
      <section className="py-16 bg-primary/10 border-y-2 border-primary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <Badge className="mb-4 bg-primary text-primary-foreground">
              <Calendar size={14} className="mr-1" />
              Upcoming Event
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-3 sm:mb-4">
              Knowledge Nexus 2026 — Bridging Research, Innovation & Impact
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
              Two-Day Online International Multidisciplinary Conference · ISBN Q3 Compendium Publication
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mt-4">
              <span className="flex items-center gap-1">
                <Calendar size={16} className="text-primary" />
                19–20 September 2026 · 11:00 AM – 5:00 PM
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={16} className="text-primary" />
                Online (Google Meet)
              </span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => openLightbox(knowledgeNexusPage1, "Knowledge Nexus 2026 brochure — about the conference")}
              className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
            >
              <img
                src={knowledgeNexusPage1}
                alt="Knowledge Nexus 2026 brochure — about the conference"
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onClick={() => openLightbox(knowledgeNexusPage2, "Knowledge Nexus 2026 brochure — conference tracks and guidelines")}
              className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
            >
              <img
                src={knowledgeNexusPage2}
                alt="Knowledge Nexus 2026 brochure — conference tracks and guidelines"
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center space-y-4"
          >
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <a href="https://forms.gle/niiXeBqXgg5b4vxF9" target="_blank" rel="noopener noreferrer">
                  Paper + ISBN Publication
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-6 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <a href="https://forms.gle/xBXqW7Nh6AGBvmxs5" target="_blank" rel="noopener noreferrer">
                  Paper Presentation Only
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-6 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <a href="https://forms.gle/Payu7cChFTRi3R6J8" target="_blank" rel="noopener noreferrer">
                  Participation Only
                </a>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="rounded-full px-6 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <Link to="/workshops/knowledge-nexus-2026">More Details</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Registration and abstract submission: 10 September 2026 · Only 50 presentation slots — first-come, first-reviewed, first-confirmed
            </p>
          </motion.div>
        </div>
      </section>
      )}

      {/* Upcoming Event - FDP Series 2: AI Powered Education */}

      {showFdpUpcoming && (
      <section className="py-16 bg-primary/5 border-y border-primary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <Badge className="mb-4 bg-primary text-primary-foreground">
              <Calendar size={14} className="mr-1" />
              Upcoming Event
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-3 sm:mb-4">
              FDP Series 2 — AI Powered Education
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
              Enhancing Student Engagement and Outcomes — Step Into the Future of Teaching
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mt-4">
              <span className="flex items-center gap-1">
                <Calendar size={16} className="text-primary" />
                June 20, 2026 · 11:00 AM – 5:30 PM
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={16} className="text-primary" />
                Online
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onClick={() => openLightbox(fdpAiEducationS2, "FDP Series 2 — AI Powered Education brochure")}
            className="max-w-2xl mx-auto rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow mb-8"
          >
            <img
              src={fdpAiEducationS2}
              alt="FDP Series 2 — AI Powered Education brochure"
              className="w-full h-auto"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center space-y-3"
          >
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <a href="https://forms.gle/AusAqC4kQrdVzrMj9" target="_blank" rel="noopener noreferrer">
                  Register Now
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <Link to="/workshops/fdp-ai-education">
                  More Details
                </Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Last date: 15th June 2026 · ₹350 (Inclusive of GST) · Limited seats — first 30 registrations get entry only
            </p>
          </motion.div>
        </div>
      </section>
      )}

      {/* Upcoming Event - Spectrum of Knowledge Conference 2026 */}
      {showSpectrumUpcoming && (
      <section className="py-16 bg-primary/10 border-y-2 border-primary/20">

        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-primary text-primary-foreground">
              <Calendar size={14} className="mr-1" />
              Upcoming Event
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-3 sm:mb-4">
              Spectrum of Knowledge Conference 2026
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
              Promoting Excellence in Multidisciplinary Research — Call for Papers
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mt-4">
              <span className="flex items-center gap-1">
                <Calendar size={16} className="text-primary" />
                June 27, 2026 · 10:30 AM – 5:30 PM
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={16} className="text-primary" />
                Online (Google Meet)
              </span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => openLightbox(spectrumPage1, "Spectrum of Knowledge Conference 2026 - Call for Papers")}
              className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
            >
              <img 
                src={spectrumPage1} 
                alt="Spectrum of Knowledge Conference 2026 - Call for Papers" 
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onClick={() => openLightbox(spectrumPage2, "Spectrum of Knowledge Conference 2026 - Guidelines and Sub-themes")}
              className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
            >
              <img 
                src={spectrumPage2} 
                alt="Spectrum of Knowledge Conference 2026 - Guidelines and Sub-themes" 
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center space-y-4"
          >
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <a href="https://forms.gle/EdyyUCf5pUSkeSpR7" target="_blank" rel="noopener noreferrer">
                  Register for Paper Presentation and Publication
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-6 sm:px-10 py-5 sm:py-6 text-sm sm:text-lg"
                asChild
              >
                <a href="https://forms.gle/UK86PXQbwZuwuDVH7" target="_blank" rel="noopener noreferrer">
                  Register for Participation Only
                </a>
              </Button>
            </div>
            {showEarlyBird && (
              <p className="text-sm text-muted-foreground">
                🎉 Early Bird Discount: 20% off if you register before June 5, 2026!
              </p>
            )}
          </motion.div>
        </div>
      </section>
      )}

      {/* Upcoming Event - The Art of Balancing Life (concluded, now listed under Past Events) */}
      {false && (
        <section className="py-16 bg-secondary/30 border-y border-border/50">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <Badge className="mb-4 bg-primary text-primary-foreground">
                <Calendar size={14} className="mr-1" />
                Upcoming Event · FREE
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-3">
                The Art of Balancing Life — From Comfort to Harmony
              </h2>
              <p className="text-muted-foreground italic mb-4">
                जीवन को संतुलित करने की कला
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1">
                  <Calendar size={16} className="text-primary" />
                  08 August 2026 · 10:30 AM – 1:30 PM
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={16} className="text-primary" />
                  Online (Google Meet)
                </span>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                Free online seminar by <span className="font-semibold text-foreground">Dr. N. K. Sharma</span> on
                mindfulness, stress management, and work–life balance. FREE E-Certificate for every participant.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8" asChild>
                  <a href="https://forms.gle/NdD6NocoECVtvJey5" target="_blank" rel="noopener noreferrer">
                    Register FREE Now
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8" asChild>
                  <Link to="/workshops/balancing-life">View Details</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      )}





      {/* Past Events Section */}
      <section className="py-16 bg-accent/10">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge variant="outline" className="mb-4 border-muted-foreground/50">
              <Calendar size={14} className="mr-1" />
              Past Events
            </Badge>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Our Past Events
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A look back at the workshops, conferences, and training programs we've organized.
            </p>
          </motion.div>

          {/* One-Day Workshop: Transforming Classroom Challenges into Research */}
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("transforming-classroom-challenges")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>Transforming Classroom Challenges into Research</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "transforming-classroom-challenges" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                October 9, 2026 · 12:00 PM–1:00 PM · Modern College of Professional Studies, Ghaziabad
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "transforming-classroom-challenges" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      One-day workshop on action research for reflective and effective teaching, organized by the Research Development & IPR Cell of Modern College of Professional Studies in collaboration with APRA Group of Knowledge. Speaker: Ms. Himani Raizada.
                    </p>
                    <div
                      onClick={() => openLightbox(transformingClassroomWorkshop, "Transforming Classroom Challenges into Research workshop flyer")}
                      className="max-w-3xl mx-auto rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                    >
                      <img
                        src={transformingClassroomWorkshop}
                        alt="Workshop flyer for Transforming Classroom Challenges into Research, October 9, 2026"
                        className="w-full h-auto"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Two-Day International Conference: Knowledge Nexus 2026 (concluded) */}
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("knowledge-nexus-2026")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>Knowledge Nexus 2026 — Bridging Research, Innovation & Impact</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "knowledge-nexus-2026" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                September 19–20, 2026 · 11:00 AM–5:00 PM · Online (Google Meet)
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "knowledge-nexus-2026" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      Two-Day Online International Multidisciplinary Conference with ISBN Q3 Compendium publication, organised by APRA Group of Knowledge.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-6">
                      <div
                        onClick={() => openLightbox(knowledgeNexusPage1, "Knowledge Nexus 2026 brochure — about the conference")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img
                          src={knowledgeNexusPage1}
                          alt="Knowledge Nexus 2026 brochure — about the conference"
                          className="w-full h-auto"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div
                        onClick={() => openLightbox(knowledgeNexusPage2, "Knowledge Nexus 2026 brochure — conference tracks and guidelines")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img
                          src={knowledgeNexusPage2}
                          alt="Knowledge Nexus 2026 brochure — conference tracks and guidelines"
                          className="w-full h-auto"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                    <Link to="/workshops/knowledge-nexus-2026" className="text-primary font-semibold hover:underline text-sm">
                      View Event Details →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Six-Day Online Workshop: AI-Powered Education */}
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("ai-powered-education-six-day")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>Six-Day Online Workshop — AI-Powered Education</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "ai-powered-education-six-day" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                August 3–7 & 10, 2026 · 12:00 PM–1:00 PM · Online (Google Meet)
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "ai-powered-education-six-day" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      Enhancing Student Engagement and Outcomes — a six-day workshop for B.Ed. students of VMLG College, held in academic collaboration with APRA Group of Knowledge.
                    </p>
                    <div
                      onClick={() => openLightbox(aiPoweredEducationSixDayWorkshop, "Six-Day Online Workshop — AI-Powered Education brochure")}
                      className="max-w-2xl mx-auto rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                    >
                      <img
                        src={aiPoweredEducationSixDayWorkshop}
                        alt="Six-Day Online Workshop — AI-Powered Education brochure"
                        className="w-full h-auto"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Event -1: The Art of Balancing Life (concluded) */}
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("balancing-life")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>The Art of Balancing Life — From Comfort to Harmony</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "balancing-life" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                August 8, 2026 · Online (Google Meet)
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "balancing-life" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      Free online seminar by Dr. N. K. Sharma on mindfulness, stress management, and
                      work–life balance · FREE E-Certificate for every participant.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div
                        onClick={() => openLightbox(balancingLifeBrochure1, "The Art of Balancing Life - Seminar brochure (page 1)")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img
                          src={balancingLifeBrochure1}
                          alt="The Art of Balancing Life - Seminar brochure (page 1)"
                          className="w-full h-auto"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div
                        onClick={() => openLightbox(balancingLifeBrochure2, "The Art of Balancing Life - Seminar brochure (page 2)")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img
                          src={balancingLifeBrochure2}
                          alt="The Art of Balancing Life - Seminar brochure (page 2)"
                          className="w-full h-auto"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                    <Button variant="outline" className="rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
                      <Link to="/workshops/balancing-life">View Event Details</Link>
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Event 0.5: Spectrum of Knowledge Conference 2026 */}
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("spectrum-2026")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>Spectrum of Knowledge Conference 2026</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "spectrum-2026" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                June 27, 2026 · Online (Google Meet)
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "spectrum-2026" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      Online National Conference promoting excellence in multidisciplinary research — ISBN publication opportunity, e-certificates, and best paper awards.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div
                        onClick={() => openLightbox(spectrumBrochure2026Page1, "Spectrum of Knowledge Conference 2026 - Call for Papers and registration")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img
                          src={spectrumBrochure2026Page1}
                          alt="Spectrum of Knowledge Conference 2026 - Call for Papers and registration"
                          className="w-full h-auto"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div
                        onClick={() => openLightbox(spectrumBrochure2026Page2, "Spectrum of Knowledge Conference 2026 - Guidelines and sub-themes")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img
                          src={spectrumBrochure2026Page2}
                          alt="Spectrum of Knowledge Conference 2026 - Guidelines and sub-themes"
                          className="w-full h-auto"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Event 0: FDP Series 2 (auto-moves here once its date passes) */}
          {!showFdpUpcoming && (
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("fdp-s2")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>FDP Series 2 — AI Powered Education</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "fdp-s2" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                June 20, 2026 · Online
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "fdp-s2" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      Enhancing Student Engagement and Outcomes — Step Into the Future of Teaching
                    </p>
                    <div
                      onClick={() => openLightbox(fdpAiEducationS2, "FDP Series 2 — AI Powered Education brochure")}
                      className="max-w-2xl mx-auto rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                    >
                      <img
                        src={fdpAiEducationS2}
                        alt="FDP Series 2 — AI Powered Education brochure"
                        className="w-full h-auto"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          )}

          {/* Event 1: FDP AI Education */}
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("fdp")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>AI Powered Education: Enhancing Student Engagement and Outcomes</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "fdp" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                April 4, 2026 · Online (Google Meet)
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "fdp" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      Faculty Development Program (FDP) — Step Into the Future of Teaching: Be an AI-Enabled Educator
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div
                        onClick={() => openLightbox(fdpAiEducationPage1, "FDP - AI Powered Education flyer page 1")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img 
                          src={fdpAiEducationPage1} 
                          alt="FDP - AI Powered Education flyer page 1" 
                          className="w-full h-auto"
                loading="lazy"
                decoding="async"
                        />
                      </div>
                      <div
                        onClick={() => openLightbox(fdpAiEducationPage2, "FDP - AI Powered Education flyer page 2")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img 
                          src={fdpAiEducationPage2} 
                          alt="FDP - AI Powered Education flyer page 2" 
                          className="w-full h-auto"
                loading="lazy"
                decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Event 2: Two-Day Research Conference */}
          <div className="max-w-5xl mx-auto mb-4">
            <button
              onClick={() => toggleEvent("conference")}
              className="w-full text-center group cursor-pointer"
            >
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors mb-1 inline-flex items-center gap-2 px-2">
                <span>Two-Day Future-Forward Research Conference</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${expandedEvent === "conference" ? "rotate-180" : ""}`} />
              </h3>
              <p className="text-muted-foreground text-sm">
                January 16-17, 2026 · Google Meet Platform
              </p>
            </button>

            <AnimatePresence>
              {expandedEvent === "conference" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 text-center">
                    <p className="text-muted-foreground mb-4">
                      Global Trends and Interdisciplinary Innovation
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div
                        onClick={() => openLightbox(conferenceFlyer1, "Conference flyer - Call for papers and important dates")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img 
                          src={conferenceFlyer1} 
                          alt="Conference flyer - Call for papers and important dates" 
                          className="w-full h-auto"
                loading="lazy"
                decoding="async"
                        />
                      </div>
                      <div
                        onClick={() => openLightbox(conferenceFlyer2, "Conference flyer - Submission guidelines and sub-themes")}
                        className="rounded-xl overflow-hidden shadow-lg cursor-zoom-in hover:shadow-xl transition-shadow"
                      >
                        <img 
                          src={conferenceFlyer2} 
                          alt="Conference flyer - Submission guidelines and sub-themes" 
                          className="w-full h-auto"
                loading="lazy"
                decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mt-10"
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-10 py-6 text-lg"
              asChild
            >
              <Link to="/gallery">
                View Event Gallery
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Why Choose Our Workshops?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We deliver transformative learning experiences that combine theory with practice.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center border-border/50 hover:border-primary/30 transition-colors">
                  <CardHeader>
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="text-primary" size={28} />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Images className="mx-auto text-primary mb-6" size={48} />
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              See Our Workshops in Action
            </h2>
            <p className="text-muted-foreground mb-8">
              Browse through photos from our past workshops and training sessions to get a glimpse of the transformative experiences we create.
            </p>
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
              asChild
            >
              <a href="/gallery">
                View Gallery
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <BookOpen className="mx-auto text-primary mb-6" size={48} />
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Collaborate With Us
            </h2>
            <p className="text-muted-foreground mb-8">
              Want to conduct a workshop or training program in partnership with us? We welcome 
              collaborations with individuals and organizations to create impactful learning experiences together.
            </p>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8"
              asChild
            >
              <a href="https://wa.me/message/PQ6G2FPVROSKH1" target="_blank" rel="noopener noreferrer">
                Propose a Collaboration
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
      <Lightbox src={lightbox?.src ?? null} alt={lightbox?.alt} onClose={() => setLightbox(null)} />
    </div>
  );
};

export default Workshops;
