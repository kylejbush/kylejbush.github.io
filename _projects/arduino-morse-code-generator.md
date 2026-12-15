---
title: "Arduino-Based Morse Code Generator"
period: "Summer 2024"
status: "Completed"
role: "Individual Course Project"
organization: "University of Tennessee — ECE 301"
disciplines: ["Electronics","Embedded systems"]
description: "Development and testing of an Arduino-based Morse code practice device using modified circuitry and software."
tools: ["Arduino UNO R3","Arduino IDE","C/C++","Breadboard prototyping","Microcontroller interfacing","LCD interfacing","Analog and digital I/O","Hardware testing"]
tools_heading: "Tools & Technical Skills"
order: 45
cover: "/assets/images/arduino-morse-code-generator/buzzer-prototype.webp"
cover_alt: "Assembled Arduino and breadboard Morse code generator with a buzzer and illuminated LCD displaying speed and characters."
cover_caption: "Completed Morse code generator in its audible-output configuration."
figures:
  - id: circuit
    path: "/assets/images/arduino-morse-code-generator/circuit.webp"
    alt: "Modified Arduino circuit diagram showing a breadboard, parallel LCD, potentiometer, and buzzer."
    caption: "Modified circuit using the components available in the ELEGOO starter kit."
  - id: led-prototype
    path: "/assets/images/arduino-morse-code-generator/led-prototype.webp"
    alt: "Working Arduino Morse code generator with an illuminated blue LED and LCD displaying transmission speed and characters."
    caption: "Prototype configured for visual Morse code output using an LED."
gallery: []
documents: []
---
## Project Overview

For my ECE 301 course project, I adapted the random Morse code generator design described by Glen Popiel in *Arduino for Ham Radio* to operate using only components available in the ELEGOO UNO R3 Super Starter Kit.

The device generates random Morse code characters at an adjustable transmission speed while displaying the corresponding characters on an LCD.

## Design Requirements

- Utilize only components available in the ELEGOO UNO R3 Super Starter Kit.
- Retain the functionality of the original Morse code generator.
- Provide adjustable Morse code transmission speed.
- Display the transmission speed and generated characters on an LCD.
- Implement an LED output configuration for quiet operation.

## My Contributions

- Modified an existing circuit design to accommodate available electronic components.
- Reconfigured the LCD interface from I2C to parallel digital communication.
- Modified Arduino software to support the revised hardware configuration.
- Assembled and tested a functional breadboard prototype.
- Implemented both audible buzzer and visual LED output configurations.

## Engineering Approach

### Circuit Design

The original design required an I2C LCD module and a piezo speaker that were unavailable in the starter kit. I adapted the circuit to use a standard 16×2 LCD and an active buzzer.

{% include engineering-figure.html id="circuit" %}

### Software Development

I modified the original Arduino code to use the LiquidCrystal library, reconfigured digital pin assignments, and revised the display layout to present the transmission speed and scrolling Morse code characters.

### Hardware Integration and Testing

I assembled the modified circuit and tested its functionality using both a buzzer and an LED for Morse code output.

{% include engineering-figure.html id="led-prototype" %}

## Results and Outcomes

The completed prototype successfully generated random Morse code characters at adjustable transmission speeds. I verified the generated signals against a Morse code reference and confirmed proper operation of the LCD, buzzer, and LED configurations.

The project was completed using only components from the approximately $60 starter kit, without purchasing additional hardware.

Testing identified a limitation associated with using a single potentiometer to control both transmission speed and LCD contrast. Independent potentiometers were identified as a potential improvement.

## References

G. Popiel (KW5GP), *Arduino for Ham Radio*, ARRL, 2014.

Arduino, “Liquid Crystal Displays (LCD) with Arduino,” *Arduino Documentation*, November 18, 2021. [Arduino LCD documentation](https://docs.arduino.cc/learn/electronics/lcd-displays/).
