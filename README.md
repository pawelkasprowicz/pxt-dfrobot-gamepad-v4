# DFRobot GamePad V4.0 for micro:bit V2

![DFRobot GamePad V4.0](dfrobot%20game%20pad%20for%20microbit%20v4.0.jpg)

MakeCode extension for DFRobot GamePad V4.0 and BBC micro:bit V2.

A simple educational library providing joystick control, seven buttons
and adjustable vibration strength.

Supports MakeCode Blocks, JavaScript and Python.

**Version: 0.5.4**

**Languages: English / Polski**

---

## Features

- Seven digital buttons
- Button pressed, held and released events
- Button state detection
- Two-axis analog joystick
- Three selectable joystick ranges
- Manual joystick calibration
- Adjustable joystick dead zone
- Three joystick response characteristics
- Independent X and Y axis inversion
- Continuous and timed vibration
- Adjustable vibration strength from 0 to 100%
- Automatic hardware initialization
- Automatic button debouncing
- English and Polish block localization

---

## Hardware compatibility

- DFRobot GamePad V4.0
- BBC micro:bit V2

## Pin configuration

| Component | micro:bit pin | Function |
|---|---|---|
| Joystick X | P1 | Analog input |
| Joystick Y | P2 | Analog input |
| Button A | P5 | Digital input |
| Button B | P11 | Digital input |
| Button C | P13 | Backward / Down |
| Button D | P14 | Right |
| Button E | P15 | Forward / Up |
| Button F | P16 | Left |
| Button Z | P8 | Joystick push button |
| Vibration motor | P12 | Digital output / PWM |

Buttons use active-low logic with internal pull-up resistors.

Pins P5 and P11 are shared with the built-in micro:bit A and B buttons.

The library does not use pin P0.

---

## Joystick ranges

Both joystick axes support three selectable output ranges.

| Range | Minimum | Center | Maximum |
|---|---:|---:|---:|
| Percent | -100 | 0 | 100 |
| Signed 255 | -255 | 0 | 255 |
| Raw ADC | 0 | Approximately 512 | 1023 |

Raw ADC readings are not affected by calibration, dead zone,
response characteristics or axis inversion.

Actual minimum and maximum values depend on the joystick hardware.

## Joystick calibration

Use the calibration block while the joystick is in its neutral position.

The library calculates the center position using 20 ADC samples.

Calibration is performed only when requested by the user.

Automatic calibration during startup is not performed.

## Dead zone

The dead zone eliminates small unwanted joystick movements
near the center position.

- Default: 10%
- Minimum: 0%
- Maximum: 30%

## Joystick response characteristics

Three response modes are available:

- Linear - proportional response
- Smooth - increased precision near the center
- Dynamic - increased sensitivity near the center

| Normalized input | Linear | Smooth | Dynamic |
|---:|---:|---:|---:|
| 0% | 0 | 0 | 0 |
| 10% | 10 | 1 | 32 |
| 25% | 25 | 6 | 50 |
| 50% | 50 | 25 | 71 |
| 75% | 75 | 56 | 87 |
| 100% | 100 | 100 | 100 |

Values are calculated after dead zone compensation.

## Axis inversion

The X and Y axes can be inverted independently.

This allows the joystick direction to be adjusted
to different applications and device orientations.

---

## Button events

Each button supports three events:

| Event | Description |
|---|---|
| Pressed | Button has been pressed |
| Held | Button has been held for 1000 ms |
| Released | Button has been released |

The held event is generated once per button press.

Button scanning interval: 10 ms.

Button debounce time: 30 ms.

Joystick update interval: 20 ms.

---

## Vibration motor

The built-in vibration motor is controlled using pin P12.

The library supports:

- Vibration on
- Vibration off
- Vibration for a selected duration
- Adjustable vibration strength

### PWM parameters

| Parameter | Value |
|---|---|
| Control pin | P12 |
| PWM frequency | 1000 Hz |
| PWM period | 1000 us |
| PWM value range | 0-1023 |
| Strength range | 0-100% |
| Default strength | 100% |
| Maximum timed vibration | 10000 ms |

Vibration strength can be changed while the motor is running.

Changing the strength does not automatically start an inactive motor.

At 0% and 100%, digital output is used.

Intermediate values use PWM.

Vibration was noticeable at 10% strength during hardware testing.

Actual vibration intensity depends on the motor and power supply.

---

## Available MakeCode blocks

### Basic blocks

| Block | Description |
|---|---|
| On button event | Handle button events |
| Button is pressed | Read button state |
| Calibrate joystick | Calibrate joystick center |
| Joystick X range | Read X axis |
| Joystick Y range | Read Y axis |
| Vibration on | Start vibration |
| Vibration off | Stop vibration |
| Vibrate for ms | Timed vibration |
| Set vibration strength | Adjust vibration intensity |

### Advanced blocks

| Block | Description |
|---|---|
| Set dead zone | Adjust joystick dead zone |
| Set joystick response | Select response characteristic |
| Invert X | Reverse X axis |
| Invert Y | Reverse Y axis |

**Total: 13 blocks**

- 9 basic blocks
- 4 advanced blocks

---

## Installation

1. Open Microsoft MakeCode for micro:bit.
2. Create a new project.
3. Open Extensions.
4. Paste the following repository URL:

https://github.com/pawelkasprowicz/pxt-dfrobot-gamepad-v4

5. Select the extension.
6. Open the DFRobot GamePad block category.

---

## JavaScript example

```typescript
dfGamepad.calibrate()

dfGamepad.setDeadZone(10)

dfGamepad.setVibrationStrength(50)

dfGamepad.onButton(
    dfGamepad.GamepadButton.A,
    dfGamepad.ButtonEvent.Pressed,
    function () {
        dfGamepad.vibrate(500)
    }
)

basic.forever(function () {
    serial.writeValue(
        "X",
        dfGamepad.joystickX(
            dfGamepad.JoystickRange.Percent
        )
    )

    serial.writeValue(
        "Y",
        dfGamepad.joystickY(
            dfGamepad.JoystickRange.Percent
        )
    )

    basic.pause(100)
})
```

---

## Educational applications

The extension can be used in:

- Remote-controlled robots
- Wireless controllers
- Educational games
- Robotic arms
- Menu navigation
- Interactive devices
- Joystick-controlled mechanisms
- Haptic feedback systems

The library provides independent joystick axis values
without imposing a specific motor control algorithm.

Users can create their own calculations using standard MakeCode
mathematical blocks.

Standard micro:bit radio blocks can be used for wireless communication.

---

# Dokumentacja polska

## DFRobot GamePad V4.0 dla micro:bit V2

Biblioteka edukacyjna MakeCode przeznaczona do obsługi
gamepada DFRobot V4.0 za pomocą BBC micro:bit V2.

Biblioteka umożliwia obsługę joysticka, siedmiu przycisków
oraz silnika wibracyjnego z regulacją siły wibracji.

Obsługuje programowanie blokowe, JavaScript i Python MakeCode.

## Rozmieszczenie pinów

| Element | Pin micro:bit | Funkcja |
|---|---|---|
| Joystick X | P1 | Wejście analogowe |
| Joystick Y | P2 | Wejście analogowe |
| Przycisk A | P5 | Wejście cyfrowe |
| Przycisk B | P11 | Wejście cyfrowe |
| Przycisk C | P13 | Tył / Dół |
| Przycisk D | P14 | Prawo |
| Przycisk E | P15 | Przód / Góra |
| Przycisk F | P16 | Lewo |
| Przycisk Z | P8 | Przycisk joysticka |
| Silnik wibracyjny | P12 | Wyjście cyfrowe / PWM |

Przyciski są aktywne stanem niskim.

Biblioteka wykorzystuje wewnętrzne rezystory podciągające.

Piny P5 i P11 są współdzielone z przyciskami A i B
wbudowanymi w micro:bit.

Pin P0 nie jest wykorzystywany przez bibliotekę.

## Funkcje podstawowe

- Obsługa siedmiu przycisków
- Wykrywanie naciśnięcia przycisku
- Wykrywanie przytrzymania przycisku
- Wykrywanie zwolnienia przycisku
- Sprawdzanie aktualnego stanu przycisku
- Ręczna kalibracja joysticka
- Odczyt osi X i Y
- Włączanie i wyłączanie wibracji
- Wibracje przez określony czas
- Regulacja siły wibracji

## Zakresy joysticka

| Zakres | Minimum | Środek | Maksimum |
|---|---:|---:|---:|
| Procentowy | -100 | 0 | 100 |
| Rozszerzony | -255 | 0 | 255 |
| Surowy ADC | 0 | Około 512 | 1023 |

Odczyt surowy ADC nie uwzględnia kalibracji, martwej strefy,
charakterystyki ani odwrócenia osi.

## Funkcje zaawansowane

### Martwa strefa

Pozwala wyeliminować niewielkie przypadkowe ruchy joysticka
w pobliżu położenia neutralnego.

Zakres regulacji: 0-30%.

Domyślna wartość: 10%.

### Charakterystyka joysticka

Dostępne są trzy charakterystyki:

- Liniowa - proporcjonalna reakcja na wychylenie.
- Łagodna - większa precyzja w pobliżu środka.
- Dynamiczna - większa czułość w pobliżu środka.

### Odwracanie osi

Możliwe jest niezależne odwrócenie kierunku osi X oraz Y.

### Kalibracja

Przed kalibracją należy pozostawić joystick
w położeniu neutralnym.

Kalibracja wykonywana jest wyłącznie po wywołaniu
odpowiedniego bloku.

Biblioteka nie wykonuje automatycznej kalibracji
podczas uruchamiania programu.

## Regulacja siły wibracji

Silnik wibracyjny jest sterowany za pomocą pinu P12.

| Parametr | Wartość |
|---|---|
| Zakres regulacji | 0-100% |
| Domyślna siła | 100% |
| Częstotliwość PWM | 1000 Hz |
| Okres PWM | 1000 us |
| Zakres wartości PWM | 0-1023 |
| Maksymalny czas wibracji | 10000 ms |

Siłę wibracji można zmieniać również podczas pracy silnika.

Zmiana siły nie powoduje automatycznego uruchomienia
wyłączonego silnika.

Podczas testów sprzętowych wibracje były wyczuwalne
już przy ustawieniu 10%.

## Dostępne bloki

### Podstawowe

1. Po zdarzeniu przycisku
2. Przycisk jest naciśnięty
3. Kalibruj joystick
4. Joystick X - zakres
5. Joystick Y - zakres
6. Włącz wibracje
7. Wyłącz wibracje
8. Wibracje przez określony czas
9. Ustaw siłę wibracji

### Zaawansowane

10. Ustaw martwą strefę
11. Ustaw charakterystykę joysticka
12. Odwróć oś X
13. Odwróć oś Y

## Zastosowania

- Sterowanie robotami mobilnymi
- Zdalne sterowanie urządzeniami
- Gry edukacyjne
- Sterowanie ramionami robotycznymi
- Nawigacja po menu
- Interaktywne urządzenia elektroniczne
- Sygnalizacja za pomocą wibracji

Biblioteka nie narzuca algorytmu sterowania silnikami napędowymi.

Użytkownik może samodzielnie przetwarzać wartości joysticka
za pomocą standardowych bloków matematycznych MakeCode.

Do komunikacji bezprzewodowej można wykorzystać
standardowe bloki radio micro:bit.

---

## Version history

### Version 0.5.4

- Added adjustable vibration strength
- Added PWM vibration control at 1 kHz
- Added Polish localization for vibration strength
- Simplified joystick interface
- Removed predefined differential motor calculations
- Removed custom radio communication functions
- Updated documentation

---

## Author

Paweł Kasprowicz

## Supported target

- BBC micro:bit V2

## MakeCode

https://makecode.microbit.org/

## Repository

https://github.com/pawelkasprowicz/pxt-dfrobot-gamepad-v4

## Metadata

* for PXT/microbit