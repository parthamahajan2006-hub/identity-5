import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { type StudentProfile } from './data/siteContent';
import { CustomCursor } from './components/CustomCursor';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MeetTheFive } from './components/MeetTheFive';
import { StudentProfileModal } from './components/StudentProfileModal';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { LifeBeyondScreen } from './components/LifeBeyondScreen';
import { TechInLifeSection } from './components/TechInLifeSection';
import { DigitalFootprint } from './components/DigitalFootprint';
import { OurFuture } from './components/OurFuture';
import { Footer } from './components/Footer';

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />

      <AnimatePresence>
        {showIntro && <CinematicIntro onEnter={() => setShowIntro(false)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-[#050507] text-[#F8FAFC]">
        <Navbar onReplayIntro={() => setShowIntro(true)} />

        <main>
          <HeroSection onSelectStudent={setSelectedStudent} />
          <MeetTheFive onSelectStudent={setSelectedStudent} />
          <PortfolioShowcase />
          <LifeBeyondScreen />
          <TechInLifeSection />
          <DigitalFootprint />
          <OurFuture onSelectStudent={setSelectedStudent} />
        </main>

        <Footer />
      </div>

      <StudentProfileModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
        onSelectStudent={setSelectedStudent}
      />
    </MotionConfig>
  );
}

export default App;
