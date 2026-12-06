"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion, useInView } from "motion/react";
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from "lucide-react";
import { binarySearchSteps } from "@thinktrace/shared";
import { Button, Select } from "@thinktrace/ui";
const values = [3, 7, 12, 18, 24, 31, 42, 56, 63];
export function BinarySearch() {
  const [target, setTarget] = useState(42);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const steps = binarySearchSteps(values, target);
  const step = steps[index];
  useEffect(() => {
    if (!playing || !visible || document.hidden) return;
    const timer = setTimeout(() => {
      if (document.hidden) {
        setPlaying(false);
        return;
      }
      if (index < steps.length - 1) setIndex(index + 1);
      else setPlaying(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [playing, index, steps.length, visible]);
  return (
    <section
      className="visualizer"
      ref={ref}
      aria-label="Interactive binary search demonstration"
    >
      <div className="visualizer-top">
        <span>
          <span className="live-dot" /> ALGORITHM LAB{" "}
          <span className="muted">/ PREVIEW</span>
        </span>
        <span className="mono">O(log n)</span>
      </div>
      <div className="visualizer-body">
        <div className="split">
          <div>
            <p className="eyebrow">01 / DIVIDE & CONQUER</p>
            <h2>Binary search</h2>
          </div>
          <label className="target-label">
            Target
            <Select
              aria-label="Search target"
              value={target}
              onChange={(e) => {
                setTarget(Number(e.target.value));
                setIndex(0);
                setPlaying(false);
              }}
            >
              {[42, 3, 63, 20].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </Select>
          </label>
        </div>
        <p className="muted">One comparison. Half the possibilities.</p>
        <div className="array-grid">
          {values.map((value, i) => (
            <motion.div
              key={i}
              animate={{ scale: i < step.left || i > step.right ? 0.96 : 1 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
              className={`array-item ${i === step.mid ? "mid" : ""} ${i < step.left || i > step.right ? "discarded" : ""}`}
            >
              <span className="array-index">{i}</span>
              <div className="array-cell">{value}</div>
              <span className="pointer">
                {[
                  i === step.left ? "L" : "",
                  i === step.mid ? "M" : "",
                  i === step.right ? "R" : "",
                ]
                  .filter(Boolean)
                  .join("·") || " "}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="step-explanation" aria-live="polite">
          <span className="mono accent">
            {step.status === "found"
              ? "FOUND"
              : step.status === "not-found"
                ? "NOT FOUND"
                : `STEP ${index + 1}`}
          </span>
          <p>{step.explanation}</p>
        </div>
        <div className="code-preview" aria-hidden="true">
          <div>
            <span>01</span> <b>while</b> left ≤ right:
          </div>
          <div>
            <span>02</span> &nbsp; mid = left + (right - left) // 2
          </div>
          <div className="code-active">
            <span>03</span> &nbsp; <b>compare</b> array[mid] with target
          </div>
        </div>
      </div>
      <div className="visualizer-controls">
        <div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous step"
            disabled={index === 0}
            onClick={() => {
              setPlaying(false);
              setIndex(index - 1);
            }}
          >
            <SkipBack size={16} />
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              if (index === steps.length - 1) setIndex(0);
              setPlaying(!playing);
            }}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}{" "}
            {playing ? "Pause" : "Play"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next step"
            disabled={index === steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setIndex(index + 1);
            }}
          >
            <SkipForward size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Reset search"
            onClick={() => {
              setPlaying(false);
              setIndex(0);
            }}
          >
            <RotateCcw size={16} />
          </Button>
        </div>
        <span className="mono muted">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(steps.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
