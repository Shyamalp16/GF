import {
  ChevronLeft,
  ChevronRight,
  Coffee,
  DoorOpen,
  Heart,
  Home,
  Lightbulb,
  MessageCircle,
  Moon,
  PackageOpen,
  Phone,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { CozyScene } from "./CozyScene";
import { apologyContent } from "./content";

const stopIcons = [Home, Phone, Lightbulb, Heart, DoorOpen, MessageCircle];
const idleActions = ["wave", "kiss", "hop", "wiggle"] as const;
type IdleAction = (typeof idleActions)[number] | null;

function App() {
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState(() => new Set([0]));
  const [isWalking, setIsWalking] = useState(false);
  const [walkDirection, setWalkDirection] = useState<"forward" | "back">("forward");
  const [idleAction, setIdleAction] = useState<IdleAction>(null);
  const walkTimer = useRef<number | undefined>(undefined);
  const idleTimer = useRef<number | undefined>(undefined);
  const totalSteps = apologyContent.stops.length + 2;
  const finalStep = totalSteps - 1;
  const isIntro = step === 0;
  const isFinal = step === finalStep;
  const activeStop = apologyContent.stops[step - 1];
  const progress = step / finalStep;
  const canGoBack = step > 0;

  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: `${4 + ((index * 37) % 92)}%`,
        top: `${6 + ((index * 23) % 84)}%`,
        delay: `${(index % 8) * 0.42}s`,
        size: `${4 + (index % 4)}px`,
      })),
    [],
  );

  const setSafeStep = (nextStep: number) => {
    const boundedStep = Math.max(0, Math.min(nextStep, finalStep));
    if (boundedStep !== step) {
      setWalkDirection(boundedStep > step ? "forward" : "back");
      setIsWalking(true);
      setIdleAction(null);
      window.clearTimeout(walkTimer.current);
      window.clearTimeout(idleTimer.current);
      walkTimer.current = window.setTimeout(() => setIsWalking(false), 760);
    }
    setStep(boundedStep);
    setVisited((current) => new Set([...current, boundedStep]));
  };

  useEffect(() => {
    return () => {
      window.clearTimeout(walkTimer.current);
      window.clearTimeout(idleTimer.current);
    };
  }, []);

  const playPenguinIdleAction = () => {
    if (isWalking) return;
    const nextAction = idleActions[Math.floor(Math.random() * idleActions.length)];
    setIdleAction(nextAction);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdleAction(null), 950);
  };

  const advance = () => setSafeStep(step + 1);
  const goBack = () => setSafeStep(step - 1);

  return (
    <main className={`story-world ${isFinal ? "is-morning" : ""}`}>
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="spark-field" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      <section className="stage" aria-label="Interactive apology map">
        <div className="scene-layer" aria-label="Cozy apartment scene">
          <CozyScene mood={isFinal ? "morning" : "night"} step={step} />
          <RoomHotspots activeStep={step} onPick={setSafeStep} />
        </div>

        <div className="story-layer">
          <header className="top-note">
            <span>
              <Moon size={15} aria-hidden="true" />
              a small map back to you
            </span>
            <span>{Math.round(progress * 100)}%</span>
          </header>

          <InteractiveMap activeStep={step} visited={visited} onPick={setSafeStep} />
          <PenguinGuide
            progress={progress}
            isWalking={isWalking}
            direction={walkDirection}
            idleAction={idleAction}
            onTap={playPenguinIdleAction}
          />
        </div>
      </section>

      <section className="bottom-dock" aria-live="polite">
        <article className="story-card" key={step}>
          {isIntro && (
            <>
              <p className="kicker">
                <Sparkles size={16} aria-hidden="true" />
                {apologyContent.intro.eyebrow}, {apologyContent.recipient}
              </p>
              <h1>{apologyContent.intro.title}</h1>
              <p>{apologyContent.intro.body}</p>
            </>
          )}

          {!isIntro && !isFinal && activeStop && (
            <>
              <p className="kicker">
                <Heart size={16} aria-hidden="true" />
                stop {step} of {apologyContent.stops.length}
              </p>
              <h1>{activeStop.title}</h1>
              <p className="stop-label">{activeStop.label}</p>
              <p>{activeStop.body}</p>
              <p className="micro-note">{activeStop.softPrompt}</p>
            </>
          )}

          {isFinal && (
            <>
              <p className="kicker">
                <Sparkles size={16} aria-hidden="true" />
                soft landing
              </p>
              <h1>{apologyContent.final.title}</h1>
              <p>{apologyContent.final.body}</p>
              <p className="required-line">{apologyContent.final.requiredLine}</p>
              <div className="choice-row" aria-label="Gentle next options">
                <button type="button">
                  <MessageCircle size={18} aria-hidden="true" />
                  {apologyContent.actions.text}
                </button>
                <button type="button" className="quiet">
                  <Heart size={18} aria-hidden="true" />
                  {apologyContent.actions.space}
                </button>
              </div>
            </>
          )}
        </article>

        <nav className="step-controls" aria-label="Move through the apology">
          <button type="button" onClick={goBack} disabled={!canGoBack} aria-label="Go back">
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" className="primary-control" onClick={advance} disabled={isFinal}>
            {isFinal ? "I am here" : "Next when you are ready"}
            {!isFinal && <ChevronRight size={18} aria-hidden="true" />}
          </button>
        </nav>
      </section>
    </main>
  );
}

function InteractiveMap({
  activeStep,
  visited,
  onPick,
}: {
  activeStep: number;
  visited: Set<number>;
  onPick: (step: number) => void;
}) {
  return (
    <div className="map-panel">
      <div className="path-line" aria-hidden="true" />
      <button
        type="button"
        className={`path-node intro-node ${activeStep === 0 ? "active" : ""}`}
        onClick={() => onPick(0)}
      >
        <Sparkles size={18} aria-hidden="true" />
        <span>start</span>
      </button>

      {apologyContent.stops.map((stop, index) => {
        const nodeStep = index + 1;
        const Icon = stopIcons[index] ?? Heart;
        const unlocked = visited.has(nodeStep) || nodeStep <= activeStep + 1;

        return (
          <button
            key={stop.title}
            type="button"
            className={`path-node stop-node node-${nodeStep} ${
              activeStep === nodeStep ? "active" : ""
            } ${visited.has(nodeStep) ? "visited" : ""}`}
            onClick={() => unlocked && onPick(nodeStep)}
            disabled={!unlocked}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{nodeStep}</span>
          </button>
        );
      })}

      <button
        type="button"
        className={`path-node final-node ${activeStep === apologyContent.stops.length + 1 ? "active" : ""}`}
        onClick={() => onPick(apologyContent.stops.length + 1)}
        disabled={activeStep < apologyContent.stops.length}
      >
        <Heart size={18} aria-hidden="true" />
        <span>repair</span>
      </button>
    </div>
  );
}

function RoomHotspots({
  activeStep,
  onPick,
}: {
  activeStep: number;
  onPick: (step: number) => void;
}) {
  const hotspots = [
    { step: 1, label: "cozy date", className: "hotspot-takeout", icon: PackageOpen },
    { step: 2, label: "the call", className: "hotspot-phone", icon: Phone },
    { step: 3, label: "the pitch", className: "hotspot-idea", icon: Lightbulb },
    { step: 4, label: "waiting", className: "hotspot-couch", icon: Coffee },
    { step: 5, label: "come back", className: "hotspot-door", icon: DoorOpen },
    { step: 6, label: "repair", className: "hotspot-note", icon: Heart },
  ];

  return (
    <div className="hotspot-layer" aria-label="Tap the room objects to move through the story">
      {hotspots.map((hotspot) => {
        const Icon = hotspot.icon;
        const isActive = activeStep === hotspot.step;
        return (
          <button
            key={hotspot.step}
            type="button"
            className={`room-hotspot ${hotspot.className} ${isActive ? "active" : ""}`}
            onClick={() => onPick(hotspot.step)}
          >
            <Icon size={16} aria-hidden="true" />
            <span>{hotspot.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function PenguinGuide({
  progress,
  isWalking,
  direction,
  idleAction,
  onTap,
}: {
  progress: number;
  isWalking: boolean;
  direction: "forward" | "back";
  idleAction: IdleAction;
  onTap: () => void;
}) {
  return (
    <div
      className={`penguin-guide ${isWalking ? "is-walking" : "is-idle"} walk-${direction} ${
        idleAction ? `does-${idleAction}` : ""
      }`}
      style={{ "--walk": `${progress * 82}%` } as CSSProperties}
    >
      <button
        type="button"
        className="penguin-css"
        onClick={onTap}
        disabled={isWalking}
        aria-label="Tap the penguin for a tiny reaction"
      >
        <span className="heart-pop heart-one" aria-hidden="true" />
        <span className="heart-pop heart-two" aria-hidden="true" />
        <span className="heart-pop heart-three" aria-hidden="true" />
        <div className="penguin-body">
          <span className="penguin-head" />
          <span className="penguin-eye left" />
          <span className="penguin-eye right" />
          <span className="penguin-beak" />
          <span className="penguin-belly" />
          <span className="penguin-flipper left" />
          <span className="penguin-flipper right" />
          <span className="penguin-foot left" />
          <span className="penguin-foot right" />
        </div>
      </button>
    </div>
  );
}

export default App;
