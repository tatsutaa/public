# Cultural Festival Interactive Laser Attraction (Ver. 1 — Hardware & Optical Engineering Log)

Documentation, optical engineering analysis, and hardware fabrication log for the interactive laser-shooting minecart attraction built for our high school cultural festival.

🔗 **Live Showcase Page:** [https://github.io](https://github.io)  
🚀 **Next-Generation Evolution (Ver. 2 — Pico WH + Next.js + Firebase):** [nanzanculturalfestival](https://github.com)

---

## 1. Problem Definition & Optical Hypothesis Testing (Physics Perspective)
* **Initial Objective:** Expand the laser beam diameter using a convex lens to widen the effective target detection area.
* **Physical Constraint Encountered:** Because the distance between the moving cart and the target changed dynamically during operation, a single fixed lens failed to maintain focus, resulting in unstable sensor detection.
* **Trade-off Analysis of Alternatives:**
  * **Infrared (IR) System:** Rejected due to (1) wide beam divergence making precise targeting difficult, and (2) dedicated IR receiver module costs exceeding budget constraints.
  * **Commercial Parabolic Mirrors:** Rejected because precision optical curved mirrors were prohibitively expensive.

## 2. Mathematical Modeling & Design (Mathematics Perspective)
* **Paradigm Shift:** Transitioned from optical *refraction/transmission* (lenses) to controlled *diffuse reflection* using household aluminum foil to ensure a wide, reliable detection zone.
* **Mathematical Approach:** To optimize the geometry of the reflective surface, I mathematically calculated the **focal length of a quadratic curve (parabola)** and translated the resulting equation into a structural CAD blueprint.
* ![3D Paraboloid & Laser Focusing Simulation](paraboloid_focusing.png)
*Figure: 3D ray-tracing simulation of the parabolic reflector ($z = \frac{x^2 + y^2}{4f}$ with focal length $f = 1.0$) modeled in Python (Matplotlib), verifying that parallel incoming laser rays converge precisely onto the sensor at $(0, 0, 1.0)$.*

## 3. Prototyping & Fabrication (Engineering Perspective)
* **3D-Printed Custom Reflector:** Modeled the calculated quadratic curve in 3D CAD, fabricated the base structure using a **3D printer**, and lined the inner surface with aluminum foil—achieving the desired optical characteristics at minimal cost.
* **Mathematical Wire Routing:** Calculated optimal sensor wire lengths across the attraction frame using the **point-to-line distance formula** to minimize material waste and mechanical tension.
* **Optical Safety & Low-Cost Control:** Physically restricted the rotational range of the laser turret to prevent eye exposure, and implemented initial control logic using **Studuino** and **Excel VBA macros**.

---

## 4. Hardware Fabrication & Wiring Process
Custom sensor extension harnesses were fabricated by hand to connect targets across the attraction frame:

| Step | Process | Reference Image |
| :--- | :--- | :--- |
| **1. Preparation** | Bundled jumper wires and stripping/cutting tools (`stripper.jpg`) | ![Tools](stripper.jpg) |
| **2. Wire Cutting & Stripping** | Cut leads to calculated lengths and stripped insulation (`setudandousen.jpg`, `himakunasidousen.jpg`) | ![Stripped Wires](himakunasidousen.jpg) |
| **3. Splicing & Soldering** | Twisted and soldered sensor leads to extension wires (`nejiru.jpg`, `kuttukeru.jpg`) | ![Twisted Wires](nejiru.jpg) |
| **4. Insulation & Completion** | Applied electrical insulation tape during live festival operation (`tepu.jpg`, `kansei.jpg`) | ![Completed Harness](kansei.jpg) |

---

## 5. Field Lessons & Evolution to Ver. 2
Operating this attraction live at the cultural festival uncovered key engineering bottlenecks that drove the development of **Ver. 2 (`nanzanculturalfestival`)**:

1. **Insulation Reliability:** Standard electrical tape (`tepu.jpg`) peeled off under mechanical stress during live operation, requiring frequent emergency soldering repairs. Upgraded to **heat-shrink tubing** in Ver. 2.
2. **System Latency & Scalability:** Migrated from Studuino + Excel macros to an **OS-less Raspberry Pi Pico WH (edge processing)** integrated with **Next.js and Firebase Realtime Database** for low-latency scoring and digital queue ticketing.

