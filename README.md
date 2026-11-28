# Cultural Festival Interactive Laser Attraction (Ver. 1 — Hardware & Field Log)

Documentation and hardware engineering log for the interactive laser-shooting minecart attraction built for our high school cultural festival. 

🔗 **Live Showcase Page:** [https://github.io](https://github.io)  
🚀 **Next-Generation Evolution (Ver. 2 — Pico WH + Next.js + Firebase):** [nanzanculturalfestival](https://github.com)

---

## Project Overview
This repository serves as the initial prototype record (**Ver. 1**) and public showcase website (`index.html`, `nanzanfestival.css`, `nanzanfestival.js`) for our physical attraction. Visitors rode a hand-built cart and shot targets using a laser system.

### Key Engineering & Mathematical Highlights
* **Mathematical Wire Routing:** Calculated optimal wire lengths across the physical attraction frame using the **point-to-line distance formula** to minimize material waste and tension.
* **Optical Safety Design:** Physically restricted the rotational range of the laser turret to prevent accidental eye exposure for visitors and staff.
* **Low-Cost Prototyping:** Built the initial control logic using **Studuino** and **Excel VBA macros** under strict budget constraints.

---

## Hardware Fabrication & Wiring Process
Custom sensor extension harnesses were fabricated by hand to connect targets across the attraction frame:

| Step | Process | Reference Image |
| :--- | :--- | :--- |
| **1. Preparation** | Bundled jumper wires and stripping/cutting tools (`stripper.jpg`) | ![Tools](stripper.jpg) |
| **2. Wire Cutting & Stripping** | Cut leads to calculated lengths and stripped insulation (`setudandousen.jpg`, `himakunasidousen.jpg`) | ![Stripped Wires](himakunasidousen.jpg) |
| **3. Splicing & Soldering** | Twisted and soldered sensor leads to extension wires (`nejiru.jpg`, `kuttukeru.jpg`) | ![Twisted Wires](nejiru.jpg) |
| **4. Insulation & Completion** | Applied electrical insulation tape during live festival operation (`tepu.jpg`, `kansei.jpg`) | ![Completed Harness](kansei.jpg) |

---

## Lessons Learned & Evolution to Ver. 2
Operating this system live at the cultural festival revealed three critical engineering bottlenecks, which directly drove the architecture of **Ver. 2 (`nanzanculturalfestival`)**:

1. **Insulation Reliability:** Standard electrical tape (`tepu.jpg`) peeled off under mechanical stress during live operation, requiring frequent emergency soldering repairs. Upgraded to **heat-shrink tubing** in Ver. 2.
2. **Optical Focusing:** Single-lens focusing failed as target distances varied dynamically. Replaced with a **3D-printed quadratic curve (parabolic) reflector** lined with aluminum foil.
3. **System Latency & Scalability:** Migrated from Studuino + Excel macros to an **OS-less Raspberry Pi Pico WH (edge processing)** integrated with **Next.js and Firebase Realtime Database** for real-time scoring and digital queue ticketing
