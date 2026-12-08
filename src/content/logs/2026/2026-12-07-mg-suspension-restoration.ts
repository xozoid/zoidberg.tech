import imgCoilovers from "src/assets/logs/2026/2026-12-07-mg-coilovers.jpg";
import imgWheels from "src/assets/logs/2026/2026-12-07-mg-wire-wheels.jpg";
import imgUpright from "src/assets/logs/2026/2026-12-07-mg-front-upright.jpg";
import imgRearAxle from "src/assets/logs/2026/2026-12-07-mg-rear-axle.jpg";
import imgGeometry from "src/assets/logs/2026/2026-12-07-mg-suspension-geometry.png";
import imgSweep from "src/assets/logs/2026/2026-12-07-mg-suspension-sweep.png";
import type { LogEntry } from "src/content/logs/types";
import { createFootnotes } from "src/lib/footnotes";

const suspensionNotes = createFootnotes({
  targets: "Minimum and maximum design targets",
  peakToPeak: "Peak-to-peak variation",
  clearance: "Minimum location with sufficient clearance to small body shock",
  softTarget:
    "Soft target is exceeded here; no solution meeting all targets found",
  stockLocation: "Stock location ±0.25 in",
});

const mgSuspensionRestoration = {
  title: "Suspension design, axle restoration, and battery delivery",
  slug: "2026-12-07-mg-suspension-restoration",
  icon: "engineering",

  date: "2026-12-07",

  summary: [
    "Computed the front suspension geometry, rebuilt the front uprights and rear axle, stripped the wire wheels, and received the battery cells for the electric conversion.",
  ],

  tags: ["MG Midget", "EV conversion", "Suspension", "Restoration"],
  allTags: [
    "MG Midget",
    "EV conversion",
    "Restoration",
    "Suspension",
    "Suspension geometry",
    "Double wishbone",
    "Coilovers",
    "QA1",
    "Bump steer",
    "Camber",
    "Wheel bearings",
    "Tapered roller bearings",
    "Kingpins",
    "Rear axle",
    "Differential",
    "Wire wheels",
    "LiFePO4",
    "CALB",
    "Battery packaging",
  ],

  project: {
    label: "MG electric conversion",
    href: "/artifacts/mg-midget",
  },

  stats: [
    { label: "Front suspension", value: "Geometry computed" },
    { label: "Wheel travel", value: "4.50 in", class: "font-mono" },
    { label: "Bump steer", value: "0.02° P2P", class: "font-mono" },
    { label: "Axle assemblies", value: "Rebuilt" },
    { label: "Battery cells", value: "40 × 314 Ah", class: "font-mono" },
    {
      label: "Nominal pack energy",
      value: "38.2 kWh",
      class: "font-mono",
    },
  ],

  details: [
    `
    <p>
      Since getting the monocoque blasted, I've been working on restoring
      the mechanical assemblies and designing the replacement front
      suspension. The project is gradually transitioning from disassembly
      and restoration into detailed design and fabrication.
    </p>

    <h2>Front suspension geometry</h2>
    <p>
      The original front suspension uses lever-arm dampers that also serve
      as the upper suspension links. I'm replacing these with dedicated
      upper control arms and conventional coilovers while retaining
      the original uprights.
    </p>

    <p>
      The computed geometry meets all the hard constraints and most
      of the soft optimization targets. Roll-center movement remains
      the primary compromise, exceeding the desired 2-inch peak-to-peak
      target at 4.25 inches.
    </p>

    <p>
      Bump steer is well controlled, with 0.02°
      of peak-to-peak toe variation at straight-ahead steering across
      the full 4.5 inches of suspension travel. The estimated ride
      frequency of 1.7 Hz also falls within the desired range.
    </p>

    <figure>
        <table class="[&_td:nth-child(4)]:font-bold [&_td:nth-child(n+3)]:text-center">
        <thead>
          <tr>
            <th>Parameter</th>
            <th>Condition</th>
            <th>Min${suspensionNotes.ref("targets")}</th>
            <th>Computed</th>
            <th>Max${suspensionNotes.ref("targets")}</th>
            <th>Unit</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td rowspan="2" scope="rowgroup">Shock length</td>
            <td>Max bump</td>
            <td>9.50</td>
            <td>10.09</td>
            <td>13.50</td>
            <td rowspan="2" scope="rowgroup">in</td>
          </tr>
          <tr>
            <td hidden></td>
            <td>Max droop</td>
            <td>9.50</td>
            <td>13.11</td>
            <td>13.50</td>
            <td hidden></td>
          </tr>
        </tbody>
        <tbody>
          <tr>
            <td rowspan="3" scope="rowgroup">Camber</td>
            <td>Rest</td>
            <td>−1.00</td>
            <td>−0.75</td>
            <td>−0.50</td>
            <td rowspan="3" scope="rowgroup">°</td>
          </tr>
          <tr>
            <td hidden></td>
            <td>Max bump</td>
            <td>—</td>
            <td>−0.75</td>
            <td>0.00</td>
            <td hidden></td>
          </tr>
          <tr>
            <td hidden></td>
            <td>Max droop</td>
            <td>—</td>
            <td>−0.52</td>
            <td>0.50</td>
            <td hidden></td>
          </tr>
        </tbody>
        <tbody>
          <tr>
            <td>Camber slope</td>
            <td>Rest</td>
            <td>−0.70</td>
            <td>−0.41</td>
            <td>−0.30</td>
            <td>°/in</td>
          </tr>
          <tr>
            <td>Toe</td>
            <td>Rest</td>
            <td>0.03</td>
            <td>0.09</td>
            <td>0.13</td>
            <td>°</td>
          </tr>
          <tr>
            <td>Bump steer${suspensionNotes.ref("peakToPeak")}</td>
            <td>Straight ahead</td>
            <td>—</td>
            <td>0.02</td>
            <td>0.20</td>
            <td>°</td>
          </tr>
          <tr>
            <td>Steering arm X</td>
            <td>Max droop</td>
            <td>18.13${suspensionNotes.ref("clearance")}</td>
            <td>18.17</td>
            <td>—</td>
            <td>in</td>
          </tr>
          <tr>
            <td>Roll-center movement${suspensionNotes.ref("peakToPeak")}</td>
            <td>—</td>
            <td>—</td>
            <td>4.25${suspensionNotes.ref("softTarget")}</td>
            <td>2.00</td>
            <td>in</td>
          </tr>
          <tr>
            <td>Ride frequency</td>
            <td>—</td>
            <td>1.5</td>
            <td>1.7</td>
            <td>2.0</td>
            <td>Hz</td>
          </tr>
          <tr>
            <td>Wheel center X</td>
            <td>Rest</td>
            <td>23.45${suspensionNotes.ref("stockLocation")}</td>
            <td>23.90</td>
            <td>23.95${suspensionNotes.ref("stockLocation")}</td>
            <td>in</td>
          </tr>
        </tbody>
      </table>
      <figcaption class="text-sm ml-4">
        ${suspensionNotes.list()}
      </figcaption>
    </figure>
    `,
    {
      type: "image",
      src: imgGeometry,
      alt: "Front, side, and top views of the suspension at rest, droop, and bump in chassis and ground coordinates",
      caption: "Suspension geometry at rest and through its travel.",
      size: "md",
    },
    {
      type: "image",
      src: imgSweep,
      alt: "Plots of camber, bump steer, shock length, roll center, and other suspension characteristics through travel",
      caption: "Suspension characteristics across the range of travel.",
      size: "md",
    },
    `
    <p>
      I also evaluated the sensitivity of the geometry to fabrication
      tolerances. Adjustable upper control arm mounting points and
      steering rack position should let me tune the suspension after
      fabrication without adjustable-length control arms.
    </p>

    <p>
      The selected QA1 coilovers have arrived and are assembled.
      Packaging constraints around the steering linkage and chassis
      led me to use smaller 1.875-inch-ID springs rather than the
      more common 2.5-inch-ID springs.
    </p>
    `,
    {
      type: "image",
      src: imgCoilovers,
      alt: "Two assembled QA1 coilovers with small-diameter coil springs",
      caption: "The assembled QA1 coilovers for the new front suspension.",
      size: "lg",
    },
    `
    <p>
      With the geometry computed and the physical shocks available
      to measure, I've started designing the actual metal components.
      The control arms and mounting brackets need to realize the
      calculated geometry while accommodating the physical envelopes
      of the springs, steering linkage, and surrounding chassis.
    </p>

    <h2>Front upright restoration</h2>
    <p>
      The original front upright assemblies have been rebuilt.
      This included replacing the kingpins and bushings, cleaning
      and painting the components, and installing new brake discs.
    </p>

    <p>
      While rebuilding the hubs, I also upgraded the original
      angular-contact ball bearings to tapered roller bearings,
      allowing me to set the bearing endplay during assembly.
    </p>
    `,
    {
      type: "image",
      src: imgUpright,
      alt: "Rebuilt MG Midget front upright with a new brake disc",
      caption:
        "A rebuilt front upright with renewed kingpin components, wheel bearings, and brake disc.",
      size: "md",
    },
    `
    <p>
      Retaining the original uprights also means retaining the
      original splined hubs, wire wheels, and brake mounting
      interfaces while redesigning the suspension around them.
    </p>

    <h2>Rear axle restoration</h2>
    <p>
      The rear axle restoration is complete. The axle housing
      and associated components have been cleaned, painted,
      and reassembled.
    </p>

    <p>
      I elected not to rebuild the differential itself, leaving the
      pumpkin intact and avoiding disturbing the existing gear setup.
    </p>
    `,
    {
      type: "image",
      src: imgRearAxle,
      alt: "Restored MG Midget solid rear axle with differential, drum brakes, and splined hubs",
      caption:
        "The restored rear axle assembly with the original differential retained.",
      size: "lg",
    },
    `
    <h2>Wire wheels</h2>
    <p>
      I've removed the tires and tubes from the wire wheels,
      leaving the bare wheel assemblies. There hasn't been any
      further progress on their restoration yet.
    </p>
    `,
    {
      type: "image",
      src: imgWheels,
      alt: "Five MG Midget wire wheels with their tires removed",
      caption: "The stripped wire wheels awaiting restoration.",
      size: "md",
    },
    `
    <h2>Battery delivery</h2>
    <p>
      The battery cells have arrived. I purchased 40 CALB
      L173F314A lithium iron phosphate cells, of which 38 are
      planned for the vehicle.
    </p>

    <p>
      No picture, because a tower of 14 shipping boxes is boring. 😴
    </p>

    <table class="[&_td:nth-child(n+2)]:text-center">
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Cell chemistry</td>
          <td>LiFePO4</td>
        </tr>
        <tr>
          <td>Nominal cell voltage</td>
          <td>3.2 V</td>
        </tr>
        <tr>
          <td>Nominal cell capacity</td>
          <td>314 Ah</td>
        </tr>
        <tr>
          <td>Purchased cells</td>
          <td>40</td>
        </tr>
        <tr>
          <td>Planned configuration</td>
          <td>38s1p</td>
        </tr>
        <tr>
          <td>Nominal pack voltage</td>
          <td>121.6 V</td>
        </tr>
        <tr>
          <td>Nominal pack energy</td>
          <td>38.2 kWh</td>
        </tr>
      </tbody>
    </table>

    <p>
      With the physical cells on hand, I can verify their dimensions
      and begin designing the battery enclosures around the actual
      hardware.
    </p>

    <p>
      The front battery enclosure is constrained
      by the steering column. Accommodating the battery cells
      may require redesigning the steering shaft with
      an offset arrangement using universal joints. This also
      opens up some flexibility in positioning the steering
      rack for the new front suspension.
    </p>

    <h2>Moving toward fabrication</h2>
    <p>
      The front uprights and rear axle are restored, the
      suspension geometry is computed, and the major battery
      hardware is on hand.
    </p>

    <p>
      The next major step is completing the mechanical design
      of the front suspension and battery enclosures so that
      fabrication can begin.
    </p>
    `,
  ],
} satisfies LogEntry;

export default mgSuspensionRestoration;
