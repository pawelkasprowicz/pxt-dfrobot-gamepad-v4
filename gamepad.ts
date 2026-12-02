/**
 * DFRobot GamePad V4.0
 * MakeCode extension for micro:bit V2
 * Version 0.5.4
 *
 * Educational edition
 * English / Polish localization
 */

//% color="#00897B" icon="\uf11b" block="DFRobot GamePad"
namespace dfGamepad {

    // =====================================
    // ENUMS
    // =====================================

    export enum JoystickRange {
        //% block="-100 ... +100"
        Percent = 0,

        //% block="-255 ... +255"
        Signed255 = 1,

        //% block="0 ... 1023"
        Raw = 2
    }

    export enum ResponseMode {
        //% block="linear"
        //% block.loc.pl="liniowa"
        Linear = 0,

        //% block="smooth"
        //% block.loc.pl="łagodna"
        Smooth = 1,

        //% block="dynamic"
        //% block.loc.pl="dynamiczna"
        Dynamic = 2
    }

    export enum GamepadButton {
        //% block="A"
        A = 0,

        //% block="B"
        B = 1,

        //% block="Backward"
        //% block.loc.pl="Tył"
        C = 2,

        //% block="Right"
        //% block.loc.pl="Prawo"
        D = 3,

        //% block="Forward"
        //% block.loc.pl="Przód"
        E = 4,

        //% block="Left"
        //% block.loc.pl="Lewo"
        F = 5,

        //% block="Z"
        Z = 6
    }

    export enum ButtonEvent {
        //% block="pressed"
        //% block.loc.pl="naciśnięto"
        Pressed = 0,

        //% block="held"
        //% block.loc.pl="przytrzymano"
        Held = 1,

        //% block="released"
        //% block.loc.pl="zwolniono"
        Released = 2
    }

    // =====================================
    // CONSTANTS
    // =====================================

    const BUTTON_EVENT_ID = 8900

    const HOLD_TIME = 1000
    const DEBOUNCE_TIME = 30

    const BUTTON_INTERVAL = 10
    const JOYSTICK_INTERVAL = 20

    const VIBRATION_PWM_PERIOD = 1000

    // =====================================
    // JOYSTICK VARIABLES
    // =====================================

    let centerX = 512
    let centerY = 512

    let deadZone = 10

    let invertX = false
    let invertY = false

    let responseMode = ResponseMode.Linear

    let currentX = 0
    let currentY = 0

    let currentRawX = 512
    let currentRawY = 512

    let calibrating = false

    // =====================================
    // VIBRATION VARIABLES
    // =====================================

    let vibrationCommand = 0
    let vibrationStrength = 100
    let vibrationActive = false

    // =====================================
    // BUTTON VARIABLES
    // =====================================

    let initialized = false

    let buttonPins: DigitalPin[] = [
        DigitalPin.P5,   // A
        DigitalPin.P11,  // B
        DigitalPin.P13,  // Backward
        DigitalPin.P14,  // Right
        DigitalPin.P15,  // Forward
        DigitalPin.P16,  // Left
        DigitalPin.P8    // Z
    ]

    let stableState: boolean[] = [
        false, false, false, false,
        false, false, false
    ]

    let lastRawState: boolean[] = [
        false, false, false, false,
        false, false, false
    ]

    let changeTime: number[] = [
        0, 0, 0, 0, 0, 0, 0
    ]

    let pressTime: number[] = [
        0, 0, 0, 0, 0, 0, 0
    ]

    let holdReported: boolean[] = [
        false, false, false, false,
        false, false, false
    ]

    // =====================================
    // JOYSTICK CALIBRATION
    // =====================================

    function calibrateJoystick(): void {

        if (calibrating) {
            return
        }

        calibrating = true

        currentX = 0
        currentY = 0

        let sumX = 0
        let sumY = 0

        for (let i = 0; i < 20; i++) {

            sumX += pins.analogReadPin(AnalogPin.P1)
            sumY += pins.analogReadPin(AnalogPin.P2)

            basic.pause(10)
        }

        let newCenterX = Math.round(sumX / 20)
        let newCenterY = Math.round(sumY / 20)

        // Reject calibration when the joystick
        // is strongly displaced.

        if (
            newCenterX >= 400 &&
            newCenterX <= 624 &&
            newCenterY >= 400 &&
            newCenterY <= 624
        ) {

            centerX = newCenterX
            centerY = newCenterY
        }

        calibrating = false

        updateJoystick()
    }

    // =====================================
    // JOYSTICK CALCULATIONS
    // =====================================

    function convertAxis(
        value: number,
        center: number
    ): number {

        let result = 0

        if (value >= center) {

            result =
                (value - center) * 100 /
                (1023 - center)

        } else {

            result =
                (value - center) * 100 /
                center
        }

        result = Math.constrain(result, -100, 100)

        if (Math.abs(result) <= deadZone) {
            return 0
        }

        if (result > 0) {

            result =
                (result - deadZone) * 100 /
                (100 - deadZone)

        } else {

            result =
                (result + deadZone) * 100 /
                (100 - deadZone)
        }

        return Math.constrain(result, -100, 100)
    }

    function applyResponse(value: number): number {

        let sign = value < 0 ? -1 : 1

        let magnitude = Math.abs(value) / 100

        if (responseMode == ResponseMode.Smooth) {

            magnitude = magnitude * magnitude

        } else if (responseMode == ResponseMode.Dynamic) {

            magnitude = Math.sqrt(magnitude)
        }

        return sign * magnitude * 100
    }

    function convertRange(
        value: number,
        raw: number,
        range: JoystickRange
    ): number {

        if (range == JoystickRange.Raw) {

            return raw
        }

        if (range == JoystickRange.Signed255) {

            return Math.round(value * 255 / 100)
        }

        return Math.round(value)
    }

    function updateJoystick(): void {

        if (calibrating) {
            return
        }

        currentRawX = pins.analogReadPin(AnalogPin.P1)
        currentRawY = pins.analogReadPin(AnalogPin.P2)

        let x = convertAxis(currentRawX, centerX)
        let y = convertAxis(currentRawY, centerY)

        if (invertX) {
            x = -x
        }

        if (invertY) {
            y = -y
        }

        currentX = applyResponse(x)
        currentY = applyResponse(y)
    }

    // =====================================
    // VIBRATION CONTROL
    // =====================================

    function updateVibration(): void {

        if (!vibrationActive || vibrationStrength == 0) {

            pins.digitalWritePin(DigitalPin.P12, 0)

            return
        }

        if (vibrationStrength == 100) {

            pins.digitalWritePin(DigitalPin.P12, 1)

            return
        }

        let pwm = Math.round(
            vibrationStrength * 1023 / 100
        )

        pins.analogWritePin(
            AnalogPin.P12,
            pwm
        )

        pins.analogSetPeriod(
            AnalogPin.P12,
            VIBRATION_PWM_PERIOD
        )
    }

    // =====================================
    // BUTTON FUNCTIONS
    // =====================================

    function eventValue(
        button: GamepadButton,
        event: ButtonEvent
    ): number {

        return button * 3 + event + 1
    }

    function readButton(index: number): boolean {

        return pins.digitalReadPin(
            buttonPins[index]
        ) == 0
    }

    function scanButtons(): void {

        let now = input.runningTime()

        for (let i = 0; i < 7; i++) {

            let raw = readButton(i)

            if (raw != lastRawState[i]) {

                lastRawState[i] = raw
                changeTime[i] = now
            }

            if (
                raw != stableState[i] &&
                now - changeTime[i] >= DEBOUNCE_TIME
            ) {

                stableState[i] = raw

                if (raw) {

                    pressTime[i] = now
                    holdReported[i] = false

                    control.raiseEvent(
                        BUTTON_EVENT_ID,
                        eventValue(i, ButtonEvent.Pressed)
                    )

                } else {

                    control.raiseEvent(
                        BUTTON_EVENT_ID,
                        eventValue(i, ButtonEvent.Released)
                    )
                }
            }

            if (
                stableState[i] &&
                !holdReported[i] &&
                now - pressTime[i] >= HOLD_TIME
            ) {

                holdReported[i] = true

                control.raiseEvent(
                    BUTTON_EVENT_ID,
                    eventValue(i, ButtonEvent.Held)
                )
            }
        }
    }

    // =====================================
    // AUTOMATIC INITIALIZATION
    // =====================================

    function initialize(): void {

        if (initialized) {
            return
        }

        initialized = true

        // Enable LED display.

        led.enable(true)
        led.setBrightness(255)

        // Disable vibration motor.

        vibrationActive = false

        pins.digitalWritePin(DigitalPin.P12, 0)

        // Initialize buttons.

        for (let i = 0; i < 7; i++) {

            pins.setPull(
                buttonPins[i],
                PinPullMode.PullUp
            )

            let state = readButton(i)

            stableState[i] = state
            lastRawState[i] = state

            changeTime[i] = input.runningTime()
            pressTime[i] = input.runningTime()

            holdReported[i] = false
        }

        // Read initial joystick values.
        // No automatic calibration.

        updateJoystick()

        // Automatic button scanning.

        control.inBackground(function () {

            while (true) {

                scanButtons()

                basic.pause(BUTTON_INTERVAL)
            }
        })

        // Automatic joystick update.

        control.inBackground(function () {

            while (true) {

                updateJoystick()

                basic.pause(JOYSTICK_INTERVAL)
            }
        })
    }

    // =====================================
    // BASIC BUTTON BLOCKS
    // =====================================

    /**
     * Run code when a button is pressed,
     * held or released.
     */
    //% block="on button %button %event"
    //% block.loc.pl="po zdarzeniu przycisku %button %event"
    //% weight=100
    export function onButton(
        button: GamepadButton,
        event: ButtonEvent,
        handler: () => void
    ): void {

        control.onEvent(
            BUTTON_EVENT_ID,
            eventValue(button, event),
            handler
        )
    }

    /**
     * Check whether a button is pressed.
     */
    //% block="button %button is pressed"
    //% block.loc.pl="przycisk %button jest naciśnięty"
    //% weight=99
    export function isPressed(
        button: GamepadButton
    ): boolean {

        return stableState[button]
    }

    // =====================================
    // BASIC JOYSTICK BLOCKS
    // =====================================

    /**
     * Calibrate joystick center.
     * Release joystick before calibration.
     */
    //% block="calibrate joystick"
    //% block.loc.pl="kalibruj joystick"
    //% weight=98
    export function calibrate(): void {

        calibrateJoystick()
    }

    /**
     * Joystick X position in selected range.
     */
    //% block="joystick X range %range"
    //% block.loc.pl="joystick X zakres %range"
    //% range.defl=JoystickRange.Percent
    //% weight=97
    export function joystickX(
        range: JoystickRange = JoystickRange.Percent
    ): number {

        return convertRange(
            currentX,
            currentRawX,
            range
        )
    }

    /**
     * Joystick Y position in selected range.
     */
    //% block="joystick Y range %range"
    //% block.loc.pl="joystick Y zakres %range"
    //% range.defl=JoystickRange.Percent
    //% weight=96
    export function joystickY(
        range: JoystickRange = JoystickRange.Percent
    ): number {

        return convertRange(
            currentY,
            currentRawY,
            range
        )
    }

    // =====================================
    // VIBRATION BLOCKS
    // =====================================

    /**
     * Turn vibration motor on.
     */
    //% block="vibration on"
    //% block.loc.pl="włącz wibracje"
    //% weight=95
    export function vibrationOn(): void {

        vibrationCommand += 1

        vibrationActive = true

        updateVibration()
    }

    /**
     * Turn vibration motor off.
     */
    //% block="vibration off"
    //% block.loc.pl="wyłącz wibracje"
    //% weight=94
    export function vibrationOff(): void {

        vibrationCommand += 1

        vibrationActive = false

        updateVibration()
    }

    /**
     * Vibrate for a selected time.
     */
    //% block="vibrate for %milliseconds ms"
    //% block.loc.pl="wibracje przez %milliseconds ms"
    //% milliseconds.min=0
    //% milliseconds.max=10000
    //% milliseconds.defl=500
    //% weight=93
    export function vibrate(
        milliseconds: number
    ): void {

        milliseconds = Math.constrain(
            milliseconds,
            0,
            10000
        )

        vibrationOn()

        let command = vibrationCommand

        basic.pause(milliseconds)

        if (command == vibrationCommand) {

            vibrationOff()
        }
    }

    /**
     * Set vibration strength from 0 to 100 percent.
     * Does not start the motor automatically.
     */
    //% block="set vibration strength %strength %%"
    //% block.loc.pl="ustaw siłę wibracji %strength %%"
    //% strength.min=0
    //% strength.max=100
    //% strength.defl=100
    //% weight=92
    export function setVibrationStrength(
        strength: number
    ): void {

        vibrationStrength = Math.constrain(
            strength,
            0,
            100
        )

        updateVibration()
    }

    // =====================================
    // ADVANCED BLOCKS
    // =====================================

    /**
     * Set joystick dead zone.
     */
    //% block="set dead zone %value %%"
    //% block.loc.pl="ustaw martwą strefę %value %%"
    //% value.min=0 value.max=30 value.defl=10
    //% advanced=true
    //% weight=89
    export function setDeadZone(
        value: number
    ): void {

        deadZone = Math.constrain(value, 0, 30)
    }

    /**
     * Set joystick response characteristic.
     */
    //% block="set joystick response %mode"
    //% block.loc.pl="ustaw charakterystykę joysticka %mode"
    //% advanced=true
    //% weight=88
    export function setResponse(
        mode: ResponseMode
    ): void {

        responseMode = mode
    }

    /**
     * Invert joystick X axis.
     */
    //% block="invert X %enabled"
    //% block.loc.pl="odwróć oś X %enabled"
    //% advanced=true
    //% weight=87
    export function invertXAxis(
        enabled: boolean
    ): void {

        invertX = enabled
    }

    /**
     * Invert joystick Y axis.
     */
    //% block="invert Y %enabled"
    //% block.loc.pl="odwróć oś Y %enabled"
    //% advanced=true
    //% weight=86
    export function invertYAxis(
        enabled: boolean
    ): void {

        invertY = enabled
    }

    // =====================================
    // AUTOMATIC START
    // =====================================

    initialize()
}