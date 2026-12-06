const filterButtons = document.querySelectorAll(".filter-button");
const searchInput = document.querySelector("#system-search");
const systemCards = [...document.querySelectorAll(".system-card")];
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const timelineSteps = [...document.querySelectorAll(".timeline-step")];
const flowStages = [...document.querySelectorAll(".flow-stage")];

let activeFilter = "all";

function updateSystems() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  systemCards.forEach((card) => {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = !query || `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(query);
    const isVisible = matchesFilter && matchesSearch;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    updateSystems();
  });
});

searchInput.addEventListener("input", updateSystems);

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    updateSystems();
    searchInput.blur();
  }
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }
});

const historyEntries = {
  gravity: {
    count: "01 / 04",
    title: "Control begins with the line.",
    copy: "Gravity and manual flow adjustment make the delivery path visible, but flow can vary with setup and conditions. The pump changes the method of control; it does not remove the need to understand the full fluid pathway.",
    takeaway: "The first control loop is human: observe, adjust, and check."
  },
  early: {
    count: "02 / 04",
    title: "Metering moves beyond the bedside.",
    copy: "The supplied lecture traces early insulin-pump prototypes to the 1960s and outpatient pump use to the late 1970s and early 1980s. Mechanized delivery made portability possible, bringing power, setup, and monitoring into the story.",
    takeaway: "More control brings more system components to manage."
  },
  digital: {
    count: "03 / 04",
    title: "The interface becomes part of the device.",
    copy: "The lecture identifies a 2013 touchscreen pump milestone. A clearer interface can change how people interact with a device, but a display still reports device information—not independent confirmation of what reached the patient.",
    takeaway: "Usability matters, but it does not replace measurement."
  },
  feedback: {
    count: "04 / 04",
    title: "Sensors add a feedback loop.",
    copy: "Sensor-linked insulin systems combine pump delivery with glucose-sensor information. In hybrid closed-loop approaches, sensor data can inform delivery adjustments; the added sensing and inference also create failure modes that basic flow checks may not reveal.",
    takeaway: "Feedback can improve control—and makes sensing part of safety."
  }
};

const historyTitle = document.querySelector("#history-title");
const historyCopy = document.querySelector("#history-copy");
const historyTakeaway = document.querySelector("#history-takeaway");
const historyCount = document.querySelector("#history-count");
const historyProgress = document.querySelector("#history-progress");

timelineSteps.forEach((button, index) => {
  button.addEventListener("click", () => {
    const entry = historyEntries[button.dataset.era];
    if (!entry) return;

    timelineSteps.forEach((step) => {
      const isActive = step === button;
      step.classList.toggle("is-active", isActive);
      step.setAttribute("aria-pressed", String(isActive));
    });

    historyTitle.textContent = entry.title;
    historyCopy.textContent = entry.copy;
    historyTakeaway.textContent = entry.takeaway;
    historyCount.textContent = entry.count;
    historyProgress.style.width = `${((index + 1) / timelineSteps.length) * 100}%`;
  });
});

const deliveryStages = {
  reservoir: {
    label: "01 / PRODUCT",
    title: "What is in the reservoir?",
    copy: "The prepared solution and its concentration define what the delivery system can move. A pump controls fluid movement; it does not determine the medicine’s concentration.",
    insight: "Start with the product and the intended route—not the display."
  },
  metering: {
    label: "02 / ACTUATION",
    title: "A mechanism turns a setting into motion.",
    copy: "A motor drives a mechanism—such as a peristaltic pumping element or syringe plunger—to displace fluid. The programmed rate is a target for the system, not a direct patient-end reading.",
    insight: "The actuator moves fluid; its setpoint is not the measured outcome."
  },
  sensing: {
    label: "03 / OBSERVATION",
    title: "Sensors observe specific conditions.",
    copy: "Sensors and alarms can monitor device conditions such as pressure or air in the line. They help identify some faults, but a detected condition is not a direct measurement of drug mass entering the patient.",
    insight: "An alarm is evidence about a condition—not a complete account of delivery."
  },
  line: {
    label: "04 / FLUID PATH",
    title: "Tubing is part of the system.",
    copy: "The administration set, connections, and setup affect the fluid path. Resistance, compliance, occlusion, and changes in setup can shape what happens between the pump mechanism and the patient.",
    insight: "Assess the complete path, not the pump in isolation."
  },
  patient: {
    label: "05 / OUTCOME",
    title: "The patient is the end of the delivery chain.",
    copy: "The clinically relevant question is what amount of drug is delivered over time. That depends on the product concentration and the fluid flow actually delivered—not only the value programmed into the pump.",
    insight: "A rate display cannot, by itself, confirm the delivered dose."
  }
};

const stageLabel = document.querySelector("#stage-label");
const stageTitle = document.querySelector("#stage-title");
const stageCopy = document.querySelector("#stage-copy");
const stageInsight = document.querySelector("#stage-insight");
const storyChapters = [...document.querySelectorAll(".scroll-chapter")];
const diagramComponents = [...document.querySelectorAll(".diagram-component")];
const visualStatus = document.querySelector("#visual-status");
const visualFrame = document.querySelector("#scrolly-visual-frame");
let activeStage = "reservoir";

function setActiveStage(stageKey) {
  const stage = deliveryStages[stageKey];
  if (!stage) return;
  activeStage = stageKey;

  flowStages.forEach((button) => {
    const isActive = button.dataset.stage === stageKey;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  storyChapters.forEach((chapter) => {
    const isActive = chapter.dataset.storyStage === stageKey;
    chapter.classList.toggle("is-current", isActive);
    if (isActive) chapter.setAttribute("aria-current", "step");
    else chapter.removeAttribute("aria-current");
  });
  diagramComponents.forEach((component) => {
    component.classList.toggle("is-active", component.dataset.component === stageKey);
  });

  stageLabel.textContent = stage.label;
  stageTitle.textContent = stage.title;
  stageCopy.textContent = stage.copy;
  stageInsight.textContent = stage.insight;
  visualStatus.textContent = stage.label;
}

flowStages.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveStage(button.dataset.stage);
    const chapter = storyChapters.find((item) => item.dataset.storyStage === button.dataset.stage);
    chapter?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center"
    });
  });
});

if ("IntersectionObserver" in window) {
  const storyObserver = new IntersectionObserver((entries) => {
    const activeEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
    if (activeEntry) setActiveStage(activeEntry.target.dataset.storyStage);
  }, { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.1, 0.4, 0.7] });

  storyChapters.forEach((chapter) => storyObserver.observe(chapter));
}

const interruptionSlider = document.querySelector("#path-interruption");
const interruptionOutput = document.querySelector("#path-state");
const visualPathState = document.querySelector("#visual-path-state");
const deliveryLine = document.querySelector("#illustrative-delivery");
const deliveryArea = document.querySelector("#illustrative-area");
const chartDescription = document.querySelector("#chart-description");
const flowAnimations = [
  document.querySelector("#flow-animation-one"),
  document.querySelector("#flow-animation-two")
];

function updateInterruption() {
  const interruption = Number(interruptionSlider.value) / 100;
  const endpoint = 58 + interruption * 142;
  const curve = `M62 58 C160 58 205 ${endpoint} 292 ${endpoint} H530`;
  const state = interruption === 0
    ? "Path open"
    : interruption < 0.65 ? "Partial interruption" : "Path interrupted";
  const particlePath = `M143 197 H${656 - interruption * 81}`;

  deliveryLine.setAttribute("d", curve);
  deliveryArea.setAttribute("d", `${curve} L530 200H62Z`);
  flowAnimations.forEach((animation) => {
    animation.setAttribute("path", particlePath);
    animation.setAttribute("dur", `${4 + interruption * 8}s`);
  });
  interruptionOutput.textContent = state;
  interruptionSlider.setAttribute("aria-valuetext", state);
  visualPathState.textContent = state.toUpperCase();
  visualFrame.classList.toggle("has-interruption", interruption > 0);
  visualFrame.classList.toggle("is-interrupted", interruption === 1);
  chartDescription.textContent = `The command remains steady while an illustrative delivery line changes with the slider. Current conceptual state: ${state}. This is not a clinical simulator.`;
}

interruptionSlider.addEventListener("input", updateInterruption);
updateInterruption();
